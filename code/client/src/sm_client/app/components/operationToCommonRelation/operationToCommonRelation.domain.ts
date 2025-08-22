// LINT_TAG 62BC6DB143CCDEDE3DB0E836C55DE44B4708509D5BE0A5ED1B7B703B020B159A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {EventQueueService} from "../../appEvent/event.queue.service";
import {GOperation} from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import {OperationCodeQueryRequestDTO} from "src/sm_client/app/common/dataservice/dto/operationCodeQueryRequestDTO.model";
import {OperationCodeToCommonCriteriaResponseListDTO} from "src/sm_client/app/common/dataservice/dto/OperationCodeToCommonCriteriaResponseListDTO.model";
import {OperationCodeToCommonCriteriaResponseDTO} from "src/sm_client/app/common/dataservice/dto/OperationCodeToCommonCriteriaResponseDTO.model";
import {Injectable} from "@angular/core";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type OperationToCommonRelationDomainEventTypes = 'OPERATION_RECORD_CHANGED';
@Injectable({
    providedIn: 'root',
})
export class OperationToCommonRelationDomain extends EventQueueService<OperationToCommonRelationDomainEventTypes, any> implements DomainInterface {
    accessType: string;
    usingChildren: boolean;
    operationToCommonGridData: GOperation[];
    currentSelectedOperationRecord: GOperation;
    currentOperationToCommonGridResults: GOperation[];
    currentRecordIndex: number;
    firstLoad:boolean;
    createNewDisable:boolean;
    queryObject: any;
    gridSettings: any;
    operationToCommonCritListGridData: OperationCodeToCommonCriteriaResponseDTO[];
    operationToCommonCritCurrentResults: OperationCodeToCommonCriteriaResponseDTO[];
    operationToCriteriaCurrentRecord: OperationCodeToCommonCriteriaResponseDTO;
    operationToCriteriaCurrentIndex: number;

    constructor () {
        super();
        this.clear();
    }

    clear(): any {
        this.queryObject = {};
        this.gridSettings = {};
        this.usingChildren = false;
        this.currentSelectedOperationRecord = {} as GOperation;
    }

    onBusinessUnitUpdated(userData: any): any {
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    getOriginalOperationToCommonGridList(){
        return this.operationToCommonGridData;
    }

    getCurrentOperationToCommonGridList(){
        return this.currentOperationToCommonGridResults;
    }
    getCurrentOperationToCommonGridData(){
        return this.currentSelectedOperationRecord;
    }

    getCurrentOperationToCommonRecordIndex(){
        return this.currentRecordIndex;
    }

    setCurrentOperationToCommonGridList(data: GOperation[]) {
        this.currentOperationToCommonGridResults = data;
    }

    setCurrentOperationToCommonGridData(data: GOperation) {
        this.currentSelectedOperationRecord = data;
    }

    setCurrentOperationToCommonRecordIndex(index: number) {
        this.currentRecordIndex = index;
    }

    // Common Criteria

    getOriginalOperationToCommonCritGridList(){
        return this.operationToCommonCritListGridData;
    }

    getCurrentOperationToCommonCritGridList(){
        return this.operationToCommonCritCurrentResults;
    }
    getCurrentOperationToCommonCritGridData(){
        return this.operationToCriteriaCurrentRecord;
    }

    getCurrentOperationToCommonCritRecordIndex(){
        return this.operationToCriteriaCurrentIndex;
    }

    setCurrentOperationToCommonCritGridList(data: OperationCodeToCommonCriteriaResponseDTO[]) {
        this.operationToCommonCritCurrentResults = data;
    }

    setCurrentOperationToCommonCritGridData(data: OperationCodeToCommonCriteriaResponseDTO) {
        this.operationToCriteriaCurrentRecord = data;
    }

    setCurrentOperationToCommonCritRecordIndex(index: number) {
        this.operationToCriteriaCurrentIndex = index;
    }

}

