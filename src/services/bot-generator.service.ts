// services/bot-generator.service.ts
import { Player } from '../models/player';

export class BotGeneratorService {
  private names: string[] = ['Ana', 'Luis', 'Marta', 'Pedro', 'Sofía', 'Diego'];

  createFakePlayer(): Player {
    const randomName = this.names[Math.floor(Math.random() * this.names.length)];
    const randomSkill = Math.floor(Math.random() * 500) + 1000;
    const id = `bot-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    return new Player(id, randomName, randomSkill, true);
  }
}