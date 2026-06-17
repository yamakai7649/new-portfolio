let lockCount = 0;

const setLocked = (locked: boolean) => {
  document.body.classList.toggle('is-fixed', locked);
};

export const lockBodyScroll = () => {
  lockCount += 1;
  setLocked(true);
};

export const unlockBodyScroll = () => {
  lockCount = Math.max(0, lockCount - 1);
  setLocked(lockCount > 0);
};
