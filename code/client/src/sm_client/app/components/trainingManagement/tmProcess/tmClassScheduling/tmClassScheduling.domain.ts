'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../appEvent/event.queue.service';
import { TmSetup } from 'src/sm_client/app/common/dataservice/domain/tmSetup.model';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { QueryBuilderField, QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TmPwadmin } from 'src/sm_client/app/common/dataservice/domain/tmPwadmin.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TmClassScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassScheduleDTO.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { TmPersonnelMasterQueryListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelMasterQueryListResponseDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type TmClassSchedulingDomainEventTypes = DOMAIN_EVENT_TYPES;

type DateTypes = 'plannedStartDate' | 'plannedEndDate' | 'dateCompleted' | 'dateModified';
export interface TmTrainingClassRecord extends Omit<TmClassScheduleDTO, DateTypes> {
    plannedStartDate?: Date | string;
    plannedEndDate?: Date | string;
    dateCompleted?: Date | string;
    dateModified?: Date | string;
    isClassPurposeRevised?: string;
    isInstCommentsRevised?: string;
}
@Injectable({
    providedIn: 'root',
})
export class TmClassSchedulingDomain extends EventQueueService<TmClassSchedulingDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    originalGridData: TmTrainingClassRecord[];
    currentGridResults: TmTrainingClassRecord[];
    currentSelectedRecord: TmTrainingClassRecord;
    currentRecordIndex: number;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    newRecord: boolean;
    dataGrid: GridComponent;
    viewOnly: boolean;
    recordEdited: boolean;
    saveDataDisable: boolean;
    lastQuery: QueryRequestDTO;
    addCol: {[key: string]: QueryBuilderField;};
    startMs: number;
    tmSetup: TmSetup;
    tmPwadmin: TmPwadmin;
    qfQuery: QueryBuilderQueryType;
    allAttachmentBars: TipAttachmentBarComponent[];
    originalRecord: TmTrainingClassRecord;
    accessType: string;
    classAccessType: string;
    schedulingAccessType: string;
    deptNumList: string[];
    skillLevelList: GInspSkillLevel[];
    trainingMethodList: string[];
    roomSetupList: string[];
    followUpFrequencyList: string[];
    classPurposeAttachment: TipAttachmentBarComponent;
    instructorCommentsAttachment: TipAttachmentBarComponent;
    classPurposeAttachSettings: TipAttachmentSettings;
    instructorCommentsAttachSettings: TipAttachmentSettings;
    canViewInstructorComment: boolean;
    userPersonnelInfo: TmPersonnelMasterQueryListResponseDTO;
    
    constructor() {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'TMfrmTMClassSchedule571';
        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear(): void {
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = -1;
        this.gridSettings = {};
        this.newRecord = false;
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.lastQuery = {};
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.originalRecord = {};
        this.allAttachmentBars = [];
        this.deptNumList = [];
        this.canViewInstructorComment = false;
    }

    getOriginalGridData(): TmTrainingClassRecord[] {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: TmTrainingClassRecord[]): void {
        this.originalGridData = originalGridData;
    }

    getCurrentGridResults(): TmTrainingClassRecord[] {
        return this.currentGridResults;
    }

    setCurrentGridResults(currentGridResults: TmTrainingClassRecord[]): void {
        this.currentGridResults = currentGridResults;
    }

    getCurrentSelectedRecord(): TmTrainingClassRecord {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TmTrainingClassRecord) {
        this.currentSelectedRecord = currentSelectedRecord ?? {};
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getGridSetting(): any {
        return this.gridSettings;
    }

    setGridSetting(gridSetting: any): void {
        this.gridSettings = gridSetting;
    }

    getDataGrid(): GridComponent {
        return this.dataGrid;
    }

    setDataGrid(dataGrid: GridComponent): void {
        this.dataGrid = dataGrid;
    }

    isRecordEdited(): boolean {
        return this.recordEdited;
    }

    setRecordEdited(recordEdited: boolean): void {
        this.recordEdited = recordEdited;
    }

    isNewRecord(): boolean {
        return this.newRecord;
    }

    setNewRecord(newRecord: boolean): void {
        this.newRecord = newRecord;
    }

    isViewOnly(): boolean {
        return this.viewOnly;
    }

    setViewOnly(viewOnly: boolean): void {
        this.viewOnly = viewOnly;
    }

    isBuIndependent(): boolean {
        return this.buIndependent;
    }

    getMenuAccessKey(): string {
        return this.menuAccessKey;
    }

    getNewRecord(userData: any): TmTrainingClassRecord {
        return {
            "businessUnit":                 userData.businessUnit,
            "updatePersonnelToSkillRel":    'F',
            "followupSurveyReq":            'F',
            "refresherCourseOnly":          'F',
            "certificateReq":               'F',
            "gradeReq":                     'F',
            "testingReq":                   'F',
            "registrationNotificationSent": 'F',
            "attachmentGrp2":               0,
            "budgetApproved":               'F',
            "trainingClassSn":              0,
            "tmTrainingClassPk":            0,
            "attachmentGrp":                0,
            "surveyReq":                    'F',
            "RStatus":                      'A'
        };
    }

    createRecord(): void {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited(): void {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel(): void {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }
}
