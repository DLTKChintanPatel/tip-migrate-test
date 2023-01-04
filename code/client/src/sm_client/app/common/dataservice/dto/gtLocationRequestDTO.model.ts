import { BaseRequestDTO } from './baseRequestDTO.model';

export interface GtLocationRequestDTO extends BaseRequestDTO {
    gtLocationPk?: number;
    location?: string;
    locationDesc?: string;
    stockRoom?: string;
    gtype?: string;
    businessUnit?: string;
    rstatus?: string;
    primaryGtLocationContact?: string;
    secondaryGtLocationContact?: string;
    alternateGtLocationContact?: string;
    isNew?: boolean;
}
