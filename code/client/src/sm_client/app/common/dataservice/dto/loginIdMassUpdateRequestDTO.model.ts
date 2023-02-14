import { AcIdsBum } from '../domain/acIdsBum.model';
export interface LoginIdMassUpdateRequestDTO {
    selectedLoginids?: AcIdsBum[];
    jobCode?: string;
    workCenter?: string;
    supervisor?: string;
    locationCode?: string;
    departmentNumber?: string;
    whenViewingScreen?: string;
    whenPrintingReport?: string;
}