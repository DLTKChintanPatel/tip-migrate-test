import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindFormLoginIdRequestDTO extends BaseRequestDTO{
    loginId?: string;
    departmentNumber?: string;
    firstName?: string;
    lastName?: string;
    inspectionStamp?: string;
    countryCode?: string;
    supervisor?: string;
    securityGroup?: string;
    includeMBURecord?: boolean;
    supplier?: string;
    siteCode?: string;
    includeInternalContact?: boolean;
    exportingData?: boolean;
}