// models/player.ts
export class Player {
  constructor(
    public id: string,
    public name: string,
    public skillLevel: number,
    public isBot: boolean = false
  ) {}
}