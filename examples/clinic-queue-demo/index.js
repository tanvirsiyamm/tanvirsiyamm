'use strict';

class Queue {
  #tickets = new Map();
  #active = null;

  arrive() {
    const id = this.#tickets.size + 1;
    this.#tickets.set(id, 'waiting');
    return id;
  }

  callNext() {
    if (this.#active !== null) throw new Error('Desk occupied');
    for (const [id, state] of this.#tickets) {
      if (state !== 'waiting') continue;
      this.#tickets.set(id, 'called');
      this.#active = id;
      return id;
    }
    return null;
  }

  close(id, outcome) {
    const state = this.#tickets.get(id);
    const canCancel = outcome === 'cancelled' && ['waiting', 'called'].includes(state);
    const canFinish = outcome === 'completed' && state === 'called';
    if (!canCancel && !canFinish) throw new Error('Invalid transition');
    if (this.#active === id) this.#active = null;
    this.#tickets.set(id, outcome);
  }
}

module.exports = { Queue };

if (require.main === module) {
  const desk = new Queue();
  const tickets = [desk.arrive(), desk.arrive(), desk.arrive()];
  console.log('Tickets:', tickets.join(', '));
  desk.close(2, 'cancelled');
  console.log('Cancelled: 2');
  console.log('First call:', desk.callNext());
  desk.close(1, 'completed');
  console.log('Next call:', desk.callNext());
}
