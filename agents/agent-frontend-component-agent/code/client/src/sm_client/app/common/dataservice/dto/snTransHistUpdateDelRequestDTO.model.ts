import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnTransHist } from '../domain/snTransHist.model';
export interface SnTransHistUpdateDelRequestDTO extends BaseRequestDTO {
    snTransHistRecord?: SnTransHist;
    isDeleting?: boolean;
    isUpdating?: boolean;
    isReactivating?: boolean;
    isCreating?: boolean;
}