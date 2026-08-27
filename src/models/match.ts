// models/match.ts
import { Player } from '../models/player';

export class Match {
  private players: Player[] = [];

  constructor(public id: string, public capacity: number) {}

  addPlayer(player: Player): void {
    this.players.push(player);
  }

  getPlayers(): Player[] {
    return this.players;
  }

  isFull(): boolean {
    return this.players.length >= this.capacity;
  }
}