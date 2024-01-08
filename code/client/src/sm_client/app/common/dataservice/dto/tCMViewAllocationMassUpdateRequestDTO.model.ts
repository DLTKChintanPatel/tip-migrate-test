import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMViewAllocationMassUpdateRequestDTO extends BaseRequestDTO {
    newShelfLifeExpirationDate?: string;
    newRoomTempExpirationDate?: string;
    newCoolerExpirationDate?: string;
    newMatHandLifeExpirationDate?: string;
    newShelfLifeWipExpirationDate?: string;
    newRemainingRoomMinutes?: number;
    newRemainingCoolerMinutes?: number;
    imMaterialAllocationPkList?: number[];
    massComments?: string;
    attachmentGroup?: number;
    newHandlingLifeExpirationDate?: string;
    newRemainingHandlingLifeMinutes?: number;
}