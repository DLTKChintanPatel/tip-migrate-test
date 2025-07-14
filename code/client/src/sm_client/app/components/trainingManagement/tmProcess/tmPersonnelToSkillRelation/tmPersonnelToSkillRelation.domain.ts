import lodash from 'lodash';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { QueryBuilderField, QueryBuilderQueryType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { PersonnelToSkillRelationObject } from 'src/sm_client/app/common/dataservice/dto/personnelToSkillRelationObject.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TmPwadmin } from 'src/sm_client/app/common/dataservice/domain/tmPwadmin.model';
import { SkillRelationRecord } from 'src/sm_client/app/common/dataservice/dto/skillRelationRecord.model';
import { PaginatedGridDomain } from '../../../tipBasicComponents/grid/paginatedGrid.domain';

export type TmPersonnelToSkillRelationDomainEventType = "RECORD_CHANGED_OR_SAVED_OR_CANCELED";

export interface ExtendedPersonnelToSkillRelationObject extends PersonnelToSkillRelationObject {
    skillLevel?: string;
    trainingType?: string;
    skillClass?: string;
}

@Injectable({
    providedIn: 'root'
})
export class TmPersonnelToSkillRelationDomain extends PaginatedGridDomain<ExtendedPersonnelToSkillRelationObject, TmPersonnelToSkillRelationDomainEventType> implements DomainInterface {
    userData: any;
    createNewDisable: boolean;
    deleteDisable: boolean;
    recordCreationInProcess: boolean;
    newQueryExecuted: boolean;
    saveDataDisable: boolean;
    dataChanged: boolean;
    queryObject: {};
    tmPersonnelToSkillRelGridData: ExtendedPersonnelToSkillRelationObject[];
    selectedListRow: ExtendedPersonnelToSkillRelationObject;
    originalRecord: ExtendedPersonnelToSkillRelationObject;
    currentTmPersonalToSkillRelationRecordIndex: number;
    currentRecordIndex: number;
    currentGridResults: ExtendedPersonnelToSkillRelationObject[];
    tmPwadmin: TmPwadmin;
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    gridSettings: any;
    startMs: number;
    accessType: string;
    addCol: {[key: string]: QueryBuilderField;};
    qfQuery: QueryBuilderQueryType;
    modifiedCritRecord: ExtendedPersonnelToSkillRelationObject;
    tmSkillRelationListData: SkillRelationRecord[];

    private readonly rowKeyPropertyName = 'pisn';

    constructor() {
        super();
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.recordCreationInProcess = false;
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.queryObject = {};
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
		this.initGridStateInfo();
        this.tmPersonnelToSkillRelGridData = [];
        this.selectedListRow = {};
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
    }

	initGridStateInfo() {
        this.resetGridStateInfo(this.getRowKeyPropertyName());
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow: ExtendedPersonnelToSkillRelationObject) {
        this.originalRecord = lodash.cloneDeep(selectedListRow);
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data: ExtendedPersonnelToSkillRelationObject[]) {
        this.currentGridResults = data;
    }

    getRowKeyPropertyName(): string {
        return this.rowKeyPropertyName;
    }
}
