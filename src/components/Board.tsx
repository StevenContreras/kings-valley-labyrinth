import { BOARD_SIZE, VALLEY_POSITION} from "../game/constants";
import type { GameState } from "../game/types";
import { isSamePosition } from "../game/position";
import "./Board.css";

type BoardProps = {
    gameState: GameState;
    selectedPieceId: string | null;
    onPieceSelect: (pieceId: string) => void;
};

export default function Board({ gameState, selectedPieceId, onPieceSelect }: BoardProps) {
    return (
        <div
            className ="board"
            style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`}}
        >
            {Array.from({ length: BOARD_SIZE * BOARD_SIZE}, (_, index) => {
                const position = {
                    row: Math.floor(index / BOARD_SIZE),
                    col: index % BOARD_SIZE,
                };

                const piece = gameState.pieces.find((candidate) => 
                    isSamePosition(candidate.position, position));
                let pieceDisplay: string | null = null;
                if (piece) {
                    pieceDisplay = piece.role === "GUARD" ? "G" : "K";
                }

                const isWall = gameState.walls.some((wall) =>
                    isSamePosition(wall, position)
                );

                const isValley = isSamePosition(position, VALLEY_POSITION);

                const isSelected = piece && piece.id === selectedPieceId;


                return (
                    <div
                        key={index}
                        className ={`cell ${isWall ? "wall" : ""} ${isValley ? "valley" : ""} ${isSelected ? "selected" : ""}`}
                        onClick={() => piece && piece.owner === gameState.currentPlayer && onPieceSelect(piece.id)}
                    >
                        {piece && (
                            <span
                                className={`piece ${
                                    piece.owner === "PLAYER_ONE" 
                                        ? "piece-player-one" 
                                        : "piece-player-two"
                                }`}
                            >
                                {pieceDisplay}
                            </span>

                        )}
                    </div>
                )
            })}

        </div>
    );
}