import { GtMaster } from '../domain/gtMaster.model';
export interface GTMasterMassUpdateRequestDTO {
    selectedGtMasters?: GtMaster[];
    owningContractClean?: boolean;
    contractAuthDocClean?: boolean;
    dateAuthDocClean?: boolean;
    customerClean?: boolean;
    stockRoomLocationClean?: boolean;
    partNumClean?: boolean;
    assetFamilyClean?: boolean;
    owningContract?: string;
    contractAuthDoc?: string;
    contractAuthDate?: Date;
    owningOrganization?: string;
    location?: string;
    partNumber?: string;
    assetFamily?: string;
}