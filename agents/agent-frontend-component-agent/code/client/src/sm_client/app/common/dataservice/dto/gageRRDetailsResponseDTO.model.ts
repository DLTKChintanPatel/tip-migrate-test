import { BaseDTO } from '../dto/baseDTO.model';
import { GtRrDetailsResultsDTO } from '../dto/gtRrDetailsResultsDTO.model';
export interface GageRRDetailsResponseDTO extends BaseDTO {
    details?: GtRrDetailsResultsDTO[];
}