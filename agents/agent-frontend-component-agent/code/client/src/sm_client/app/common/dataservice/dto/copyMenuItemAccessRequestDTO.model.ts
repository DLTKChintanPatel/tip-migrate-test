import { RequestDTO } from '../dto/requestDTO.model';
export interface CopyMenuItemAccessRequestDTO extends RequestDTO {
    sourceGroup?: string;
    targetGroup?: string;
    sourceBusUnit?: string;
    targetBusUnit?: string;
}