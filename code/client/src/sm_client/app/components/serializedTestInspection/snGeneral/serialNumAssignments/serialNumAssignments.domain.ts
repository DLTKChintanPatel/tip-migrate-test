import { Injectable } from "@angular/core";
import { DomainEventTypes } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { SerialNumberAssignmentsQueryResultObj } from "src/sm_client/app/common/dataservice/dto/serialNumberAssignmentsQueryResultObj.model";
import { SnPwadmin } from "src/sm_client/app/common/dataservice/domain/snPwadmin.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { DomainInterface } from "../../../../interfaces/domain.interface";

export type SerialNumAssignmentsDomainEventTypes = 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' | 'DELETE_RECORD';

@Injectable({
  providedIn: 'root',
})
export class SerialNumAssignmentsDomain extends EventQueueService<SerialNumAssignmentsDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    createNewDisable: boolean;
    deleteDisable: boolean;
    newQueryExecuted: boolean;
    saveDataDisable: boolean;
    recordCreationInProcess: boolean;
    dataChanged: boolean;
    queryObject: {[key: string]: any;};
    serialNumAssignmentsGridData: SerialNumberAssignmentsQueryResultObj[];
    currentGridResults: SerialNumberAssignmentsQueryResultObj[];
    selectedListRow: SerialNumberAssignmentsQueryResultObj;
    originalRecord: SerialNumberAssignmentsQueryResultObj;
    currentSerialNumAssignmentsRecordIndex: number;
    currentRecordIndex: number;
    skillLevelHistoryList: any[];
    snPwadmin: SnPwadmin;
    gridSettings: any;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    partNumberDisabled: boolean;
    supplierSiteCodeDisabled: boolean;
    partFamilyDisabled: boolean;
    manufacturerDisabled: boolean;
    accessType: string;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    selectWorkOrderFind: Function;
    partNumberFindFormGridClickOK: Function;
    
    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear(): void {
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.queryObject = {};
        this.skillLevelHistoryList = [];
        this.snPwadmin = null;
        this.gridSettings = {};
        this.clearRecords();
    }

    clearRecords(): void {
        this.serialNumAssignmentsGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentSerialNumAssignmentsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
    }

    headerFlagsReset(): void {
        this.partNumberDisabled = false;
        this.supplierSiteCodeDisabled = false;
        this.partFamilyDisabled = false;
        this.manufacturerDisabled = false;
    }

    getSelectedListRow(): SerialNumberAssignmentsQueryResultObj {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow: SerialNumberAssignmentsQueryResultObj): void {
        this.originalRecord = lodash.cloneDeep(selectedListRow);
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults(): SerialNumberAssignmentsQueryResultObj[] {
        return this.currentGridResults;
    }

    setCurrentGridResults(data: SerialNumberAssignmentsQueryResultObj[]): void {
        this.currentGridResults = data;
    }

    getOriginalGridData(): SerialNumberAssignmentsQueryResultObj[] {
        return this.serialNumAssignmentsGridData;
    }

    getCurrentRecordIndex(): number {
        return this.currentSerialNumAssignmentsRecordIndex;
    }

    setCurrentRecordIndex(currentSerialNumAssignmentsRecordIndex: number) {
        this.currentSerialNumAssignmentsRecordIndex = currentSerialNumAssignmentsRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}