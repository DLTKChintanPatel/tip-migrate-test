import { BaseDTO } from './baseDTO.model';

export interface GtMasterDeleteReactivetDTO extends BaseDTO {
    toolNums?: string [];
    businessUnit?: string;
    isDeleting?: Boolean;
    isReactivating?: Boolean;
}