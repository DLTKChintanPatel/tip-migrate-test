import { BaseDTO } from '../dto/baseDTO.model';
import { SnRefDesignatorDTO } from '../dto/snRefDesignatorDTO.model';
export interface ComponentRefDesFromBOMResponseDTO extends BaseDTO {
    snRefDesignators?: SnRefDesignatorDTO[];
}