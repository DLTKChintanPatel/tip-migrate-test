import { QueryBuilderConfig } from './src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DataSegmentExportDTO } from 'src/sm_client/app/common/dataservice/dto/dataSegmentExportDTO.model';
import { DomainInterface } from "../../interfaces/domain.interface";

export type DataSegmentExportDomainEventType = "RECORD_CHANGED" | "PREP_QUERYBUILDER";

export interface DataSegmentExportDTOExtendedType extends DataSegmentExportDTO {
    identifier?: number;
    spcVariable?: any;
    timeLapseDuration?: number;
    recordAssetAssetNum?: string;
    recordAssetAssetFam?: string;
    customTolMin?: number;
    customTolMax?: number;
    customTestName?: string;
    customRetrievalMethod?: string;
    customValue?: string;
    customValueDesc?: string;
    customFormula?: string;
}

@Injectable({
    providedIn: 'root'
})
export class DataSegmentExportDomain extends EventQueueService<DataSegmentExportDomainEventType, any> implements DomainInterface {
    userData: any;
    currentRecordIndex: number;
    currentSelectedRecord: DataSegmentExportDTOExtendedType;
    queryArg: QueryBuilderConfig;
    dataSegmentExportListGridData: DataSegmentExportDTOExtendedType[];
    dataSegmentExportListGridDataResult: DataSegmentExportDTOExtendedType[];

    constructor () {
        super();
        this.queryArg = null;
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);   
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.dataSegmentExportListGridData = [];
        this.dataSegmentExportListGridDataResult = [];
    }
}
