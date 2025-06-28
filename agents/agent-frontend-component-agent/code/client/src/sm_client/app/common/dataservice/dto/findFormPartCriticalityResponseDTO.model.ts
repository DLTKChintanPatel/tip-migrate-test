import { BaseInterface } from "../domain/baseInterface.model";

export interface FindFormPartCriticalityResponseDTO extends BaseInterface {
    partCriticalityCode?: string;
    description?: string;
    businessUnit?: string;
}