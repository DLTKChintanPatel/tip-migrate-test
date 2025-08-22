// LINT_TAG 44FB335680F38CDE1DDFD2B6D1503FE5D1F52CB61009051C2130D895ACD92F0A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {Injectable} from "@angular/core";
import {EventQueueService} from "../../../../appEvent/event.queue.service";
import {SnPwadmin} from "src/sm_client/app/common/dataservice/domain/snPwadmin.model";
import * as lodash from 'lodash';
import {InternalCustSerialNumRelQueryResponseObj} from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelQueryResponseObj.model";
import { DomainInterface } from "../../../../interfaces/domain.interface";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

const SC = new WeakMap();
export  type InternalCustSerialNumRelDomainEventTypes = 'RECORD_CHANGED_OR_SAVED_OR_CANCELED';
@Injectable({
    providedIn: 'root',
})
export class InternalCustSerialNumRelDomain extends EventQueueService<InternalCustSerialNumRelDomainEventTypes, any> implements DomainInterface {

    createNewDisable:boolean;
    deleteDisable:boolean;
    dataChanged:boolean;
    saveDataDisable: boolean;
    newQueryExecuted: boolean;
    currentRecordIndex: number;
    snPwadmin: SnPwadmin;
    queryObject: any;
    accessType:string;
    internalCustSerialNumRelGridData: InternalCustSerialNumRelQueryResponseObj[];
    currentInternalCustSerialNumRelRecordIndex:number;
    selectedListRow: InternalCustSerialNumRelQueryResponseObj;
    currentGridResults: InternalCustSerialNumRelQueryResponseObj[];
    originalRecord: InternalCustSerialNumRelQueryResponseObj;
    manufacturerDisabled: boolean;
    partFamilyDisabled: boolean;
    supplierSiteCodeDisabled: boolean;
    partNumberDisabled: boolean
    currentSelectedRecord: InternalCustSerialNumRelQueryResponseObj;
    gridSettings: any;
    allAttachmentBarSettings: TipAttachmentSettings[];
    skillLevelHistoryList: any[];
    internalCustRelAttachmentBarComponent:TipAttachmentBarComponent;
    constructor () {
        super();
        SC.set( this, {} );

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.queryObject = {};
        this.internalCustSerialNumRelGridData = [];
        this.selectedListRow = {} as InternalCustSerialNumRelQueryResponseObj;
        this.originalRecord = {} as InternalCustSerialNumRelQueryResponseObj;
        this.currentInternalCustSerialNumRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.skillLevelHistoryList = [];
        this.snPwadmin = null;
        this.gridSettings = {};
        this.allAttachmentBarSettings = [];
    }

    clear () {
        this.internalCustSerialNumRelGridData = [];
        this.selectedListRow = {} as InternalCustSerialNumRelQueryResponseObj;
        this.originalRecord = {} as InternalCustSerialNumRelQueryResponseObj;
        this.currentInternalCustSerialNumRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
        this.allAttachmentBarSettings = [];
    }

    headerFlagsReset() {
        this.partNumberDisabled = false;
        this.supplierSiteCodeDisabled = false;
        this.partFamilyDisabled = false;
        this.manufacturerDisabled = false;
    }

    getOriginalGridData(){
        return this.internalCustSerialNumRelGridData;
    }

    setOriginalGridData(data){
        this.internalCustSerialNumRelGridData=data;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.originalRecord = lodash.cloneDeep(selectedListRow);
        this.selectedListRow = lodash.cloneDeep(selectedListRow);
    }
    getCurrentSelectedIndex(){
        return this.currentInternalCustSerialNumRelRecordIndex;
    }
    setCurrentSelectedIndex(index:number){
        this.currentInternalCustSerialNumRelRecordIndex = index;
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'internalCustSerialNumRelDomain ', SC.get( this ) );
    }

    onBusinessUnitUpdated(userData: any): any {
    }

    shouldClear(userData: any): boolean {
        return false;
    }
}

