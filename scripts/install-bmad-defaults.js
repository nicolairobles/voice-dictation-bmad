#!/usr/bin/env node
/**
 * Non-interactive BMad install with default configuration.
 * Use when the interactive installer prompts don't work in your terminal
 * (e.g. Cursor's integrated terminal, certain CI environments).
 *
 * Defaults: core + bmm, Cursor IDE, standard paths.
 * Run: npm run bmad:install:defaults
 */

const path = require('node:path');
const fs = require('fs-extra');

const projectDir = process.cwd();
const projectName = path.basename(projectDir);

// Config values matching BMad defaults
const coreConfig = {
  user_name: 'Developer',
  communication_language: 'English',
  document_output_language: 'English',
  output_folder: '_bmad-output',
};

const bmmConfig = {
  project_name: projectName,
  user_skill_level: 'intermediate',
  planning_artifacts: '_bmad-output/planning-artifacts',
  implementation_artifacts: '_bmad-output/implementation-artifacts',
  project_knowledge: 'docs',
};

async function main() {
  console.log('BMad Method — Non-interactive install with defaults\n');
  console.log('Project:', projectName);
  console.log('Directory:', projectDir);
  console.log('');

  // Resolve bmad-method from node_modules (must run npm install first)
  let bmadMethodPath;
  try {
    bmadMethodPath = require.resolve('bmad-method/package.json');
    bmadMethodPath = path.dirname(bmadMethodPath);
  } catch {
    console.error('Error: bmad-method not found. Run: npm install');
    process.exit(1);
  }

  // Temporarily set process cwd context so bmad's project-root resolves correctly
  const originalCwd = process.cwd();

  // Config values use {project-root} placeholder (resolved at runtime by workflows)
  const configToInject = {
    core: {
      ...coreConfig,
      output_folder: `{project-root}/${coreConfig.output_folder}`,
    },
    bmm: {
      ...bmmConfig,
      output_folder: `{project-root}/${coreConfig.output_folder}`,
      planning_artifacts: `{project-root}/${bmmConfig.planning_artifacts}`,
      implementation_artifacts: `{project-root}/${bmmConfig.implementation_artifacts}`,
      project_knowledge: `{project-root}/${bmmConfig.project_knowledge}`,
      user_name: coreConfig.user_name,
      communication_language: coreConfig.communication_language,
      document_output_language: coreConfig.document_output_language,
    },
  };

  const { Installer } = require(path.join(bmadMethodPath, 'tools/cli/installers/lib/core/installer'));
  const { ConfigCollector } = require(path.join(bmadMethodPath, 'tools/cli/installers/lib/core/config-collector'));

  const originalCollectAll = ConfigCollector.prototype.collectAllConfigurations;
  ConfigCollector.prototype.collectAllConfigurations = async function (modules, projectDirArg, options = {}) {
    this.collectedConfig = JSON.parse(JSON.stringify(configToInject));
    this.allAnswers = {};
    for (const [mod, cfg] of Object.entries(configToInject)) {
      for (const [k, v] of Object.entries(cfg)) {
        this.allAnswers[`${mod}_${k}`] = v;
      }
    }
    return this.collectedConfig;
  };

  const installConfig = {
    actionType: 'install',
    directory: projectDir,
    installCore: true,
    modules: ['bmm'],
    ides: ['cursor'],
    skipIde: false,
    coreConfig: { ...coreConfig },
    customContent: { hasCustomContent: false },
  };

  try {
    const installer = new Installer();
    await installer.install(installConfig);
    console.log('\n✓ BMad installed successfully with default configuration.');
    console.log('  Run /bmad-help in Cursor to get started.');
  } catch (err) {
    console.error('\nInstall failed:', err.message);
    if (err.stack) console.error(err.stack);
    process.exit(1);
  } finally {
    ConfigCollector.prototype.collectAllConfigurations = originalCollectAll;
  }
}

main();
