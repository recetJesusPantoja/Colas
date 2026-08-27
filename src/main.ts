// main.ts
import { MatchmakingService } from './services/matchmaking.service';
import { BotGeneratorService } from './services/bot-generator.service';
import { Player } from './models/player';
import { Match } from './models/match';

const matchmaking = new MatchmakingService();
const botGenerator = new BotGeneratorService();

matchmaking.setOnQueueUpdate((waitingPlayers: Player[]) => {
  console.log('Jugadores en espera:', waitingPlayers.map(p => p.name));
});

matchmaking.setOnMatchFound((match: Match) => {
  console.log('¡Partida encontrada!', match.getPlayers().map(p => p.name));
});

const me = new Player('player-1', 'Tú', 1250);
matchmaking.joinQueue(me);

let botsAdded = 0;
const botInterval = setInterval(() => {
  if (botsAdded >= 3) {
    clearInterval(botInterval);
    return;
  }
  const bot = botGenerator.createFakePlayer();
  matchmaking.joinQueue(bot);
  botsAdded++;
}, 1000);