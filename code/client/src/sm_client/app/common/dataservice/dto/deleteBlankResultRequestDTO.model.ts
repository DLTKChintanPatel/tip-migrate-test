import { RequestDTO } from '../dto/requestDTO.model';
export interface DeleteBlankResultRequestDTO extends RequestDTO {
    amResultPk?: number;
}