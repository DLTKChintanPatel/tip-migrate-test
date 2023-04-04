import lodash from 'lodash';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { QueryBuilderField, QueryBuilderQueryType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { PersonnelToSkillRelationObject } from 'src/sm_client/app/common/dataservice/dto/personnelToSkillRelationObject.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

export type TmPersonnelToSkillRelationDomainEventType = "RECORD_CHANGED_OR_SAVED_OR_CANCELED" | "PREP_QUERYBUILDER";

@Injectable({
    providedIn: 'root'
})
export class TmPersonnelToSkillRelationDomain extends EventQueueService<TmPersonnelToSkillRelationDomainEventType, any> implements DomainInterface {
    userData: any;
    createNewDisable: boolean;
    deleteDisable: boolean;
    recordCreationInProcess: boolean;
    newQueryExecuted: boolean;
    saveDataDisable: boolean;
    dataChanged: boolean;
    queryObject: {};
    mapSource: any[];
    tmPersonnelToSkillRelGridData: PersonnelToSkillRelationObject[];
    selectedListRow: any;
    originalRecord: any;
    currentTmPersonalToSkillRelationRecordIndex: number;
    currentRecordIndex: number;
    currentGridResults: any[];
    tmPwadmin: any;
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    gridSettings: any;
    startMs: any;
    accessType: string;
    addCol: {[key: string]: QueryBuilderField;};
    qfQuery: QueryBuilderQueryType;
    modifiedCritRecord: PersonnelToSkillRelationObject;
    tmSkillRelationListData: any;

    constructor() {
        super();
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.recordCreationInProcess = false;
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.queryObject = {};
        this.mapSource = [];
        this.tmPersonnelToSkillRelGridData = [];
        this.selectedListRow = {};
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.tmPwadmin = null;
        this.allAttachmentBarSettings = [];
        this.gridSettings = {};
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }
        
    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {
        this.mapSource = [];
        this.tmPersonnelToSkillRelGridData = [];
        this.selectedListRow = {};
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.originalRecord = lodash.cloneDeep(selectedListRow);
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }
}
