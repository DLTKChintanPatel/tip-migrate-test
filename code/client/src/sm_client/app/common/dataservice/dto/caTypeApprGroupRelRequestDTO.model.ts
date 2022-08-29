import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeApprGroupRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    groupId?: string;
}