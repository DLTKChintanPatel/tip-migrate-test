// LINT_TAG 29D250A1D42B218201E777C06D95BB57DC7C714832767461DB2FC9A50D876296
'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../appEvent/event.queue.service';
import { TmPersonnelDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelDTO.model';
import { TmSetup } from 'src/sm_client/app/common/dataservice/domain/tmSetup.model';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { QueryBuilderField, QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TmPwadmin } from 'src/sm_client/app/common/dataservice/domain/tmPwadmin.model';
import { GDepartments } from 'src/sm_client/app/common/dataservice/domain/gDepartments.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
import { PaginatedGridDomain } from '../../../tipBasicComponents/grid/paginatedGrid.domain';

export type TmPersonnelMasterDomainEventTypes = DOMAIN_EVENT_TYPES.RECORD_CHANGED |
                                                DOMAIN_EVENT_TYPES.CREATE_RECORD |
                                                DOMAIN_EVENT_TYPES.CANCEL_CHANGES |
                                                DOMAIN_EVENT_TYPES.SAVE_CHANGES |
                                                'SHOW_PERSONNEL_TO_SKILL_PROMPT' |
                                                'OPEN_AUDIT_TRAIL';
export type RevisionInfo = {
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
}

@Injectable({
    providedIn: 'root',
})
export class TmPersonnelMasterDomain extends PaginatedGridDomain<TmPersonnelDTO, TmPersonnelMasterDomainEventTypes>implements DomainInterface {
    businessUnit: string;
    originalGridData: (TmPersonnelDTO) [];
    currentGridResults: (TmPersonnelDTO) [];
    currentSelectedRecord: TmPersonnelDTO;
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
    startMs: any;
    currentRecord: TmPersonnelDTO;
    loginIdModified: boolean;
    tmSetup: TmSetup;
    tmPwadmin: TmPwadmin;
    departmentList: GDepartments[];
    qfQuery: QueryBuilderQueryType;
    revisionInfo: RevisionInfo = {};
    newBuRecord: boolean;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'TMfrmTMPersonnelMaster571';
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.initGridStateInfo();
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
        this.currentRecord = {};
        this.revisionInfo = {};
        this.newBuRecord = false;
        this.departmentList = [];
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

    setOriginalGridData(originalGridData: TmPersonnelDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TmPersonnelDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TmPersonnelDTO) {
        this.currentSelectedRecord = currentSelectedRecord ? currentSelectedRecord : {};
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

    createRecord() {
        this.newRecord = true;
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.newBuRecord = false;
    }

    isTransitionInEditModeAllowed(url: string) {
        let allowedUrls: string[] = ["tmpersonnelmaster/personnelmaster", "tmpersonnelmaster/tmbusinessunit"];
        let allowedTransition = false;

        allowedUrls.forEach(item => {
            allowedTransition = allowedTransition || url.includes(item);
        })

        return allowedTransition;
    }

    getKeyName(): string {
        return "pisn";
    }


    initGridStateInfo() {
        this.resetGridStateInfo(this.getKeyName());
    }
}
