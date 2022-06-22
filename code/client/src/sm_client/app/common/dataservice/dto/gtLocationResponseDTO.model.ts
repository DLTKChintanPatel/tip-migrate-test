import { BaseDTO } from './baseDTO.model';

export interface GtLocationResponseDTO extends BaseDTO {
    gtLocationPk?: number;
    location?: string;
    locationDesc?: string;
    stockRoom?: string;
    gtype?: string;
    businessUnit?: string;
    status?: string;
    primaryGtLocationContact?: string;
    secondaryGtLocationContact?: string;
    alternateGtLocationContact?: string;
    revisedBy?: string;
    dateRevised?: Date;
}
