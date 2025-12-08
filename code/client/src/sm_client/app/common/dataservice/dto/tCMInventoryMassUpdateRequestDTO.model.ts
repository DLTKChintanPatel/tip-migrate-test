import { TcmInventoryRequalification } from '../domain/tcmInventoryRequalification.model';
import { BaseRequestDTO } from '../dto/baseRequestDTO.model';

export interface TCMInventoryMassUpdateRequestDTO extends BaseRequestDTO {
    newInvnStatus?: string;
    massComments?: string;
    attachmentGroup?: number;
    inverntoryList?: string[];
    inverntoryPkList?: number[];
    newShelfLifeExpirationDate?: string;
    newStorageLifeExpirationDate?: string;
    newRemainingRoomMinutes?: number;
    newRemainingHandlingLifeMinutes: number;
    newShelfLifeWipExpirationDate?: string;
    remainingRoomMinutesUpdate?: number;
    remainingHandlingLifeMinutesUpdate?: number;
    massUpdateType?: string;
    commentUpdated?: boolean;
    preReleaseNumber?: string;
    clearPreReleaseNumber?: string;
    shelfLifeCalcDateType?: string;
    manufactureDate?: string;
    newRemainingContainerQty?: number;
    remainingContainerQtyUpdate?: number;
	massReasonForAdjustmentOfContainerQty?: string;
	manufactureDateToCalculateShelfExpDate?: string;
    newMechanicalLifeMinutes?: number;
    newHandlingLifeMinutes?: number;
    newAccumulatedTime?: number;
    newStagingLifeMinutes?: number;
    newLifeLimitExpDate?: string;
    enhancedRequalificationFields?: TcmInventoryRequalification;
}