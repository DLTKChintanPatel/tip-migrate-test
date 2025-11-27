import { Injectable } from "@angular/core";
import { QueryBuilderField, QueryBuilderQueryType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { PersonnelToSkillRelationObject } from 'src/sm_client/app/common/dataservice/dto/personnelToSkillRelationObject.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TmPwadmin } from 'src/sm_client/app/common/dataservice/domain/tmPwadmin.model';
import { SkillRelationRecord } from 'src/sm_client/app/common/dataservice/dto/skillRelationRecord.model';
import { PaginatedGridDomain } from '../../../tipBasicComponents/grid/paginatedGrid.domain';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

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
    saveDataDisable: boolean;
    dataChanged: boolean;
    selectedListRow: ExtendedPersonnelToSkillRelationObject;
    tmPwadmin: TmPwadmin;
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    startMs: number;
    accessType: string;
    addCol: {[key: string]: QueryBuilderField;};
    qfQuery: QueryBuilderQueryType;
    modifiedCritRecord: ExtendedPersonnelToSkillRelationObject;
    tmSkillRelationListData: SkillRelationRecord[];

    private readonly ROW_KEY_PROPERTY_NAME = 'pisn';

    constructor() {
        super();
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.recordCreationInProcess = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.selectedListRow = {};
        this.tmPwadmin = null;
        this.allAttachmentBarSettings = [];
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
        this.selectedListRow = {};
    }

	initGridStateInfo() {
        this.resetGridStateInfo(this.getRowKeyPropertyName());
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow: ExtendedPersonnelToSkillRelationObject) {
        this.selectedListRow = selectedListRow;
    }

    getRowKeyPropertyName(): string {
        return this.ROW_KEY_PROPERTY_NAME;
    }
}
