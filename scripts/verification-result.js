export const verificationTask = 'journey-1';

export function buildResult(grade, spec, state, graderVersion) {
  const evaluated = grade(
    { id: state.runId, epoch: 1, state: { lab: { [spec.id]: state } } },
    { ...spec, modules: spec.modules.map(module => module.type) },
    1,
  );
  const passedStages = evaluated.stages.filter(stage => stage.passed).length;
  return {
    schema_version: 1,
    grader_version: graderVersion,
    mode: 'browser-self-check',
    ...evaluated,
    score_percent: Math.round(10000 * passedStages / evaluated.total_stages) / 100,
    passed_stages: passedStages,
    passed_checks: evaluated.checks.filter(check => check.passed).length,
    total_checks: evaluated.checks.length,
    elapsed_ms: Date.now() - state.startedAt,
    workflow_events: {
      drafts_saved: state.draftSaved.length,
      report_downloads: state.downloads,
      simulated_save_faults: state.faults,
      reconciliations: state.reconciliations,
    },
  };
}
