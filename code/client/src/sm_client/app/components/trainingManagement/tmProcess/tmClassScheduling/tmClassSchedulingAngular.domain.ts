'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../appEvent/event.queue.service';
import { TmSetup } from 'src/sm_client/app/common/dataservice/domain/tmSetup.model';
import { DOMAIN_EVENT_TYPES } from '../../../common/enums-angular';
import { QueryBuilderField, QueryBuilderQueryType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { TmPwadmin } from 'src/sm_client/app/common/dataservice/domain/tmPwadmin.model';
import { GDepartments } from 'src/sm_client/app/common/dataservice/domain/gDepartments.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { TipAttachmentBarComponent } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

export type TmClassSchedulingDomainEventTypes = DOMAIN_EVENT_TYPES.RECORD_CHANGED |
                                                DOMAIN_EVENT_TYPES.CREATE_RECORD |
                                                DOMAIN_EVENT_TYPES.CANCEL_CHANGES |
                                                DOMAIN_EVENT_TYPES.SAVE_CHANGES;
@Injectable({
    providedIn: 'root',
})
export class TmClassSchedulingDomain extends EventQueueService<TmClassSchedulingDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    originalGridData: any[];
    currentGridResults: any[];
    currentSelectedRecord: any;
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
    // currentRecord: any;
    // loginIdModified: boolean;
    tmSetup: TmSetup;
    tmPwadmin: TmPwadmin;
    qfQuery: QueryBuilderQueryType;

    //
    deptNumList: any[];
    deselectAll: boolean;
    allAttachmentBars: TipAttachmentBarComponent[];
    
    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'TMfrmTmClassScheduling571';
        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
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
        // this.currentRecord = {};
        this.deselectAll = false;
        this.allAttachmentBars = [];
        this.deptNumList = [];
    }

    // clearFlags(): void {
    //     this.recordEdited = false;
    //     this.newRecord = false;
    // }

    getOriginalGridData(): any[] {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: any[]): void {
        this.originalGridData = originalGridData;
    }

    getCurrentGridResults(): any[] {
        return this.currentGridResults;
    }

    setCurrentGridResults(currentGridResults: any[]): void {
        this.currentGridResults = currentGridResults;
    }

    getCurrentSelectedRecord(): any {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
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

    setGridSetting(gridSetting): void {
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

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey(): string {
        return this.menuAccessKey;
    }

    // getNewRecord(userData: any): any {
    //     return {
    //     };
    // }

    // createRecord() {
    //     this.newRecord = true;
    //     this.saveDataDisable = false;
    // }

    // recordIsEdited() {
    //     this.recordEdited = true;
    //     this.saveDataDisable = false;
    // }

    // saveCancel() {
    //     this.recordEdited = false;
    //     this.newRecord = false;
    //     this.saveDataDisable = true;
    // }
}
