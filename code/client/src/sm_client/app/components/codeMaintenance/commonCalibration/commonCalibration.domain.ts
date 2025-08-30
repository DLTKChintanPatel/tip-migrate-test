'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { GtCommCrit } from 'src/sm_client/app/common/dataservice/domain/gtCommCrit.model';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CommonCalibrationDomainEventTypes = DomainEventTypes;

@Injectable({
    providedIn: 'root',
})
export class CommonCalibrationDomain extends EventQueueService<CommonCalibrationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GtCommCrit, CommonCalibrationDomainEventTypes> {
    businessUnit: string;
    originalGridData: GtCommCrit[];
    currentGridResults: GtCommCrit[];
    currentSelectedRecord: GtCommCrit;
    currentRecordIndex: number;
    gridSettings: any;
    dataGrid: GridComponent;
    newRecord: boolean;
    recordEdited: boolean;
    viewOnly: boolean;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    queryData: {
        critCode: string;
        skillLevel: string;
        critDesc: string;
        classification: string;
        newArticle: boolean,
        calArticle: boolean,
        appliesToPmNewArticle: boolean,
        appliesToPmQuarterly: boolean,
        appliesToPmUses: boolean,
        appliesToPmWeekly: boolean,
        appliesToPmSemiAnnual: boolean,
        appliesToPmIntervals: boolean,
        appliesToPmMonthly: boolean,
        appliesToPmAnnual: boolean,
    }
    userData: {
        critCode: string;
        skillLevel: string;
        critDesc: string;
        classification: string;
        newArticle: boolean,
        calArticle: boolean,
        appliesToPmNewArticle: boolean,
        appliesToPmQuarterly: boolean,
        appliesToPmUses: boolean,
        appliesToPmWeekly: boolean,
        appliesToPmSemiAnnual: boolean,
        appliesToPmIntervals: boolean,
        appliesToPmMonthly: boolean,
        appliesToPmAnnual: boolean,
    }
    skillLevelList: GInspSkillLevel[];
    classCodeList: GClassCode[];
    isReactivating?: boolean;
    
    constructor() {
        super();
        this.clear();
        this.clearQueryData();
        this.buIndependent = true;
        this.menuAccessKey = 'GTfrmGtCommCrit477';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.commoncalibration", "COMMON_CRITERIA", "detail");
        this.skillLevelList = [];
        this.classCodeList = [];
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear (): void {
        this.clearFlags();
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = -1;
        this.isReactivating = false;
    }

    clearFlags(): void {
        this.recordEdited = false;
        this.newRecord = false;
        this.isReactivating = false;
    }

    clearQueryData(): void {
        this.queryData = {
            "critCode":              "",
            "skillLevel":            "",
            "critDesc":              "",
            "classification":        "",
            "newArticle":            undefined,
            "calArticle":            undefined,
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly":  undefined,
            "appliesToPmUses":       undefined,
            "appliesToPmWeekly":     undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmIntervals":  undefined,
            "appliesToPmMonthly":    undefined,
            "appliesToPmAnnual":     undefined,
        };
        this.userData = {
            "critCode":              "",
            "skillLevel":            "",
            "critDesc":              "",
            "classification":        "",
            "newArticle":            undefined,
            "calArticle":            undefined,
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly":  undefined,
            "appliesToPmUses":       undefined,
            "appliesToPmWeekly":     undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmIntervals":  undefined,
            "appliesToPmMonthly":    undefined,
            "appliesToPmAnnual":     undefined,
        };
    }

    getOriginalGridData(): GtCommCrit[] {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: GtCommCrit[]): void {
        this.originalGridData = originalGridData;
    }

    getCurrentGridResults(): GtCommCrit[] {
        return this.currentGridResults;
    }

    setCurrentGridResults(currentGridResults: GtCommCrit[]): void {
        this.currentGridResults = currentGridResults;
    }

    getCurrentSelectedRecord(): GtCommCrit {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GtCommCrit) {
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

    getTabInfoList(): TabInfo[] {
        return this.tabInfoList;
    }

    getNewRecord(userData: any): GtCommCrit {
        return {
            "gtCommCritPk":               0,
            "critSn":                     0,
            "critCode":                   "",
            "critRev":                    0,
            "critDesc":                   null,
            "measurementReq":             "F",
            "alwNumValues":               "F",
            "critDate":                   null,
            "whoModified":                null,
            "specMin":                    null,
            "specMax":                    null,
            "target":                     null,
            "newArticle":                 "F",
            "calArticle":                 "F",
            "instMtsn":                   null,
            "skillLevel":                 null,
            "classification":             null,
            "attachmentGrp":              0,
            "businessUnit":               userData.businessUnit,
            "passFailRequired":           "F",
            "units2":                     null,
            "appliesToPmNewArticle":      "F",
            "appliesToPmMonthly":         "F",
            "appliesToPmQuarterly":       "F",
            "appliesToPmSemiAnnual":      "F",
            "appliesToPmAnnual":          "F",
            "attachmentGrpTemplate":      0,
            "appliesToPmWeekly":          "F",
            "negativeTolerance":          null,
            "bilateralTolerance":         null,
            "positiveTolerance":          null,
            "measurementType":            "A",
            "toleranceType":              "T",
            "preloadQtyType":             "1",
            "numberRowsPerPiece":         null,
            "attachmentGrpViewable":      null,
            "gdtPrimary":                 null,
            "gdtDescription":             null,
            "toolNumbersRequired":        "F",
            "minimumNumberToolsRequired": null,
            "allowAttributeSpecs":        "F",
            "appliesToPmUses":            "F",
            "appliesToPmIntervals":       "F",
            "minimumDecimalPrecision":    null,
            "appliesToPmDays":            null,
        };
    }
}