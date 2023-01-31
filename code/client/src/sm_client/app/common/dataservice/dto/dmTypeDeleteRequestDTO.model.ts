import { RequestDTO } from '../dto/requestDTO.model';
export interface DmTypeDeleteRequestDTO extends RequestDTO {
    dmTypePk?: number;
}