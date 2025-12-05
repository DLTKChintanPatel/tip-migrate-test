import BaseComponentController from "../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { DataSegmentExportDTOExtendedType, DataSegmentExportDomain } from "./dataSegmentExport.domain";
import { DataSegmentExportService } from "./dataSegmentExport.service";

export class DataSegmentExportCommonController extends BaseComponentController {
    constructor(public name: string, public domain: DataSegmentExportDomain, 
        public tipSharedService: TipSharedService, public dataSegmentExportService: DataSegmentExportService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.dataSegmentExportListGridData.length - 1;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    setRecord(record: DataSegmentExportDTOExtendedType) { 
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    allowPrev () {
        return this.domain.dataSegmentExportListGridDataResult && this.domain.dataSegmentExportListGridDataResult.length > 1 && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.dataSegmentExportListGridDataResult && this.domain.dataSegmentExportListGridDataResult.length > 1 && this.domain.currentRecordIndex < ( this.domain.dataSegmentExportListGridDataResult.length - 1 );
    }
}
