// LINT_TAG 1D249ECF3FFE6124E52A955C9C5120FC76DA79087E4A4D0EFCB329F27F4C00D9
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {
    EnableCustomDataCaptureRequestDTO
} from "../../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import {CustomElementGetRequestDTO} from "../../../common/dataservice/dto/customElementGetRequestDTO.model";
import {GetRelatedSegmentListRequestDTO} from "../../../common/dataservice/dto/getRelatedSegmentListRequestDTO.model";
import {GetEventSegmentRelListRequestDTO} from "../../../common/dataservice/dto/getEventSegmentRelListRequestDTO.model";
import {
    CustomElementGetSaveDataRequestDTO
} from "../../../common/dataservice/dto/customElementGetSaveDataRequestDTO.model";
import {MemoRequestDTO} from "../../../common/dataservice/dto/memoRequestDTO.model";
import {ItemMasterRequestDTO} from "../../../common/dataservice/dto/itemMasterRequestDTO.model";
import {WorkOrderRequestDTO} from "../../../common/dataservice/dto/workOrderRequestDTO.model";
import {CreateLogEventRequestDTO} from "../../../common/dataservice/dto/createLogEventRequestDTO.model";

@Injectable({
    providedIn: 'root'
})

export class LogEventsViewEventService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService){
        this.angularDataService = angularDataService;
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params)
            .pipe(map(response => response.body));
    }
    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params)
            .pipe(map(response => response.body));
    }
    getRelatedSegmentList(params: GetRelatedSegmentListRequestDTO) {
        return this.angularDataService.getRelatedSegmentList(params)
            .pipe(map(response => response.body));
    }
    getEventSegmentRelList(params: GetEventSegmentRelListRequestDTO) {
        return this.angularDataService.getEventSegmentRelList(params)
            .pipe(map(response => response.body));
    }
    getSavedCustomElementDataForSn(params: CustomElementGetSaveDataRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForSn(params)
            .pipe(map(response => response.body));
    }
    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }
    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params)
            .pipe(map(response => response.body));
    }
    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params)
            .pipe(map(response => response.body));
    }
    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }
    createLogEvent(params: CreateLogEventRequestDTO) {
        return this.angularDataService.createLogEvent(params)
            .pipe(map(response => response.body));
    }
}

