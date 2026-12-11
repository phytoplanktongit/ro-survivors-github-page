// Complete the original promotion marker using the game's existing second-job trees.
// Keep promotion for story completion, achievements, appearance and Endless access.
export function upgradeSecondJob(character, jobs, trees) {
  const target = jobs.find(job => job.id === character.promotion);
  if (!target || target.rank !== 2 || target.base !== character.job ||
      !trees[target.id] || trees[target.id].length !== 3) return false;
  character.secondJobUpgrade ??= {
    version: 1,
    job: character.job,
    jobLevel: character.jobLevel,
    jobExp: character.jobExp,
    talents: { ...character.talents }
  };
  character.job = target.id;
  character.jobLevel = 1;
  character.jobExp = 0;
  delete character.spec;
  return true;
}

export function hasPendingSecondJob(character) {
  return Boolean(character.promotion && character.promotion !== character.job);
}

// A one-rank mount replaces the five-rank starting passive in these branches.
// Account for the four missing ranks in row gates; keep point costs unchanged.
export function secondJobRequiredPoints(job, branch, row, step = 5) {
  const mounted = branch === 0 && (job === 'knight' || job === 'crusader');
  return Math.max(0, row * step - (mounted && row > 0 ? 4 : 0));
}
