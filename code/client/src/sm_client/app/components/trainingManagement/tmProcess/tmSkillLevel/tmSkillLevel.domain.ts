// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { GInspSkillLevelAudit } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevelAudit.model';
import { TmSetup } from 'src/sm_client/app/common/dataservice/domain/tmSetup.model';
import { TmSkillToCourseTemplate } from 'src/sm_client/app/common/dataservice/domain/tmSkillToCourseTemplate.model';
import { TmSkillToPrereqSkill } from 'src/sm_client/app/common/dataservice/domain/tmSkillToPrereqSkill.model';
import { TmSkillToProc } from 'src/sm_client/app/common/dataservice/domain/tmSkillToProc.model';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { TipTriStateCheckbox } from 'src/sm_client/app/types/tipBasicTypes';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { TM_SKILL_LEVEL_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type TmSkillLevelDomainEventTypes = DomainEventTypes | 'OPEN_AUDIT_TRAIL' | 'DATA_DELETED_OR_REACTIVATED';

interface TmSkillLevelQueryData {
    active: boolean;
    usingChildren: boolean;
    skillLevel: string;
    preSkillLevel: string;
    skillDesc: string;
    appliesToAm: TipTriStateCheckbox;
    appliesToCa: TipTriStateCheckbox;
    appliesToNc: TipTriStateCheckbox;
    appliesToRi: TipTriStateCheckbox;
    appliesToGt: TipTriStateCheckbox;
    appliesToSn: TipTriStateCheckbox;
    appliesToIp: TipTriStateCheckbox;
    appliesToTm: TipTriStateCheckbox;
    allowSupervisorOverride: TipTriStateCheckbox;
}

@Injectable({
  providedIn: 'root',
})

export class TmSkillLevelDomain extends EventQueueService<TmSkillLevelDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GInspSkillLevel, TmSkillLevelDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GInspSkillLevel) [];
    recordEdited: boolean;
    currentSelectedRecord: GInspSkillLevel;
    originalRecord: GInspSkillLevel;
    originalGridData: (GInspSkillLevel) [];
    newRecord: boolean;
    queryData: TmSkillLevelQueryData;
    userData: TmSkillLevelQueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    startMs?: number;
    tmSetup?: TmSetup;
    newQueryExecuted: boolean;
    modifiedCritRecord: GInspSkillLevel;
    saveDataDisable: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    dataChanged: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    isGridDataModifiedApplicableGrid: boolean;
    isGridDataModifiedPreReqGrid: boolean;
    isGridDataModifiedCourseTempGrid: boolean;
    applicableProcList: TmSkillToProc[];
    preqSkillsReqList: TmSkillToPrereqSkill[];
    courseTempList: TmSkillToCourseTemplate[];
    skillLevelHistoryList: GInspSkillLevelAudit[];
    retryDeletionAfterValidationFailure: boolean;
    commentTextAttachComponent: TipAttachmentBarComponent;
    trainingCommentAttachmentComponet: TipAttachmentBarComponent;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'TMfrmGInspSkillLevel571';
        this.tabInfoList = this.getDefaultTabInfoList("app.trainingmanagement.tmskilllevel", "detail", "training");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.clearGridRelatedInfo();
        this.allAttachmentBarComponents = [];
        this.applicableProcList = [];
        this.preqSkillsReqList = [];
        this.courseTempList = [];
        this.saveDataDisable = true;
    }

    clearGridRelatedInfo() {
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.skillLevelHistoryList = [];
        this.currentSelectedRecord = null;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GInspSkillLevel[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GInspSkillLevel[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GInspSkillLevel) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }

    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren : false,
            skillLevel: "",
            preSkillLevel: "",
            skillDesc: "",
            appliesToAm: undefined,
            appliesToCa: undefined,
            appliesToNc: undefined,
            appliesToRi: undefined,
            appliesToGt: undefined,
            appliesToSn: undefined,
            appliesToIp: undefined,
            appliesToTm: undefined,
            allowSupervisorOverride: undefined
        };
        this.userData = {
            active: true,
            usingChildren : false,
            skillLevel: "",
            preSkillLevel: "",
            skillDesc: "",
            appliesToAm: undefined,
            appliesToCa: undefined,
            appliesToNc: undefined,
            appliesToRi: undefined,
            appliesToGt: undefined,
            appliesToSn: undefined,
            appliesToIp: undefined,
            appliesToTm: undefined,
            allowSupervisorOverride: undefined
        };
    }

    getDefaultTabInfoList(baseUrl: string, skillLevelDetailUrl: string, skillLevelTrainingUrl: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        return [
            {
                "name":     TM_SKILL_LEVEL_TABS.QUERY,
                "url":      baseUrl + "query",
                "title":    "QUERY"
            },
            {
                "name":     TM_SKILL_LEVEL_TABS.LIST,
                "url":      baseUrl + "list",
                "title":    "LIST"
            },
            {
                "name":     TM_SKILL_LEVEL_TABS.FORM_VIEW,
                "url":      baseUrl + skillLevelDetailUrl,
                "title":    "SKILL_LEVEL"
            },
            {
                "name":     TM_SKILL_LEVEL_TABS.TRAINING,
                "url":      baseUrl + skillLevelTrainingUrl,
                "title":    "SKILL_TRAINING"
            }
        ]
    }

}
