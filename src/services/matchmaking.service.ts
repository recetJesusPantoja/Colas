// services/matchmaking.service.ts
import { Queue } from '../data-structures/queue';
import { Player } from '../models/player';
import { Match } from '../models/match';

export class MatchmakingService {
  private queue: Queue<Player> = new Queue<Player>();
  private matchCapacity: number = 4;
  private onMatchFound?: (match: Match) => void;
  private onQueueUpdate?: (waitingPlayers: Player[]) => void;

  setOnMatchFound(callback: (match: Match) => void): void {
    this.onMatchFound = callback;
  }

  setOnQueueUpdate(callback: (waitingPlayers: Player[]) => void): void {
    this.onQueueUpdate = callback;
  }

  joinQueue(player: Player): void {
    this.queue.enqueue(player);
    this.notifyQueueUpdate();
    this.tryFormMatch();
  }

  private tryFormMatch(): void {
    if (this.queue.size() >= this.matchCapacity) {
      const match = new Match(`match-${Date.now()}`, this.matchCapacity);

      for (let i = 0; i < this.matchCapacity; i++) {
        const player = this.queue.dequeue();
        if (player) {
          match.addPlayer(player);
        }
      }

      this.notifyQueueUpdate();
      this.onMatchFound?.(match);
    }
  }

  private notifyQueueUpdate(): void {
    this.onQueueUpdate?.(this.queue.toArray());
  }

  getWaitingCount(): number {
    return this.queue.size();
  }
}