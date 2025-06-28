import { BaseInterface } from "../domain/baseInterface.model";

export interface FindFormChangeManagementResponseDTO extends BaseInterface {
    cmnumber?: string;
    cmSummary?: string;
    cmType?: string;
    cmStyle?: string;
    partNumber?: string;
    cmSupplier?: string;
    businessUnit?: string;
    cmStatus?: string;
}