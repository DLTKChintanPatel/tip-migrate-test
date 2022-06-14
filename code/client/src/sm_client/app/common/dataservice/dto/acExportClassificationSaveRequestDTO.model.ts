import {AcExportClassification} from "../domain/acExportClassification.model";

export interface AcExportClassificationSaveRequestDTO {
    exportClassificationRecord?: AcExportClassification;
    isNew?: boolean;
    isReactivating?: boolean;
}