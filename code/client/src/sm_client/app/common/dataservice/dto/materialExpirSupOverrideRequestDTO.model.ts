import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface MaterialExpirSupOverrideRequestDTO extends BaseRequestDTO {
    modLinkFrom?: string;
    matAllocSnsn?: number;
    ModLinkRev?: number;
    matAllocSnsnList?: number[];
}