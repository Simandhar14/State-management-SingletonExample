interface Game {
  id: String;
  whitePlayerName: String;
  blackPlayerName: String;
  moves: String[];
}

export const games: Game[] = [];

//singleton pattern
export class GameManager {
  private static instance: GameManager; //static attributes are associated with the class and not with the object
  games: Game[] = [];
  private constructor() {
    this.games = [];
  }

  static getInstance() {
    //create a single instance of gameManager and return it
    if (!GameManager.instance) {
      GameManager.instance = new GameManager();
    }
    return GameManager.instance;
  }

  addMove(gameId: string, move: string) {
    console.log(`Adding move ${move} to game ${gameId}`);
    const game = this.games.find((g) => g.id === gameId);
    game?.moves.push(move);
  }

  addGame(gameId: string, whitePlayerName: string, blackPlayerName: string) {
    const game = {
      id: gameId,
      whitePlayerName,
      blackPlayerName,
      moves: [],
    };
    this.games.push(game);
  }

  log() {
    console.log(this.games);
  }
}

export const gameManager = GameManager.getInstance();
