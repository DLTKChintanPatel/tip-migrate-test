import { GtIntervalResult } from '../domain/gtIntervalResult.model';
export interface SaveGtIntervalResultRequestDTO {
    gtIntervalResult?: GtIntervalResult;
    currentInterval?: number;
    gtPreventMaintenancePk?: number;
    fromPreventiveMaintenance?: boolean;
}