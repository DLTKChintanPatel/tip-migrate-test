export interface SaveOrUpdateTitleOccupationRequestDTO {
    acPersonnelTitlePk?: number;
    personnelTitle?: string;
    personnelTitleDesc?: string;
    rStatus?: string;
    reactivate?: boolean;
}