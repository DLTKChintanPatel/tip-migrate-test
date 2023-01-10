// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TempEmptyModel } from '../../../common/dataservice/domain/tempEmptyModel.model';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import {DomainEventTypes, TabInfo} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {
    CustomTabInfoListSettings,
    GenericCodeMaintenanceUtils
} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CODE_MAINTENANCE_TABS} from "../../common/enums-angular";

export type SupplierCommAdminDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class SupplierCommAdminDomain extends EventQueueService<SupplierCommAdminDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, SupplierCommAdminDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    screenViewOnly: boolean;




    commAdminMemoData: (commAdminMemoDataType);
    letterSetupQmData: (letterSetupQmDataType);
    commAdminData: (commAdminDataType);

    customTabSettings: CustomTabInfoListSettings;

    constructor () {
        super();
        this.menuAccessKey = 'SRfrmSrLetterText468';
        this.customTabSettings = this.setCustomTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.suppliermanagement.suppliercommadmin", this.customTabSettings);
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    setCustomTabSettings() {
        return [
            {
                "name":     "letterlist",
                "url":      "letterlist",
                "title":    "LETTER_LIST"
            },
            {
                "name":     "header",
                "url":      "header",
                "title":    "HEADER"
            },
            {
                "name":     "introduction",
                "url":      "introduction",
                "title":    "INTRODUCTION"
            },
            {
                "name":     "bodytext",
                "url":      "bodytext",
                "title":    "BODY"
            },
            {
                "name":     "chart",
                "url":      "chart",
                "title":    "CHART"
            },
            {
                "name":     "closing",
                "url":      "closing",
                "title":    "CLOSING"
            }
        ]
    }

    clear () {
        this.letterSetupQmData = {};
        this.recordEdited = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;

        this.origCommAdminData = {};
        this.letterSetupData = [];
        this.origCommAdminMemoData = {};

        this.origLetterSetupQmData = {};

        // this.isLetterReadOnly = true;
        // this.origIsLetterReadOnly = true;

        this.resetCommAdminData();
        this.resetCommAdminMemoData();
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

    setOriginalGridData(originalGridData: TempEmptyModel[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TempEmptyModel[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TempEmptyModel) {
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

    setScreenViewOnly(viewOnly: boolean) {
        this.screenViewOnly = viewOnly;
    }

    isScreenViewOnly() {
        return this.screenViewOnly;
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


    getAvailablePeriods() {
        return [ 1, 3, 6, 12, 24 ];
    }

    resetCommAdminMemoData() {
        this.commAdminMemoData.addressText = "";
        this.commAdminMemoData.updateAddressText = false;
        this.commAdminMemoData.introText = "";
        this.commAdminMemoData.updateIntroText = false;
        this.commAdminMemoData.trendsText = "";
        this.commAdminMemoData.updateTrendsText = false;
        this.commAdminMemoData.goalsText = "";
        this.commAdminMemoData.updateGoalsText = false;
        this.commAdminMemoData.closeText = "";
        this.commAdminMemoData.updateCloseText = false;
    }

    resetLetterSetupQmData() {
        this.letterSetupQmData.configName = "";
        this.letterSetupQmData.businessUnit = "";
        this.letterSetupQmData.srVendorLetterPk = "";
        this.letterSetupQmData.showPoDelivery = "F";
        this.letterSetupQmData.showPoDeliveryOntime = "F";
        this.letterSetupQmData.showPoDeliveryEarly = "F";
        this.letterSetupQmData.showPoDeliveryLate = "F";
        this.letterSetupQmData.showPoDeliveryOutstanding = "F";
        this.letterSetupQmData.periodsPoDelivery = 12;
    }

    resetCommAdminData() {
        //Main Page Variables
        this.commAdminData.configName = "";
        this.commAdminData.businessUnit = "";

        //Header variables
        this.commAdminData.dfltLinesHeader = "";
        this.commAdminData.showAddressMtsn = "F";
        this.commAdminData.addressMtsn = 0;

        //Introduction Variables
        this.commAdminData.showAttention = "F";
        this.commAdminData.attention = "";
        this.commAdminData.showIntroMtsn = "F";
        this.commAdminData.introMtsn = 0;
        this.commAdminData.showTodaysDate = "F";
        this.commAdminData.showSubjectLine = "F";
        this.commAdminData.subjectLine = "";
        this.commAdminData.showSalutation = "F";
        this.commAdminData.salutation = "";
        this.commAdminData.showReportTitle = "F";
        this.commAdminData.reportTitle = "";
        this.commAdminData.showRangeLbl = "F";
        this.commAdminData.rangeLbl = "";
        this.commAdminData.showAddressLbl = "F";
        this.commAdminData.showSupplierLbl = "F";

        // Bodytext Variables
        this.commAdminData.showTrendsMtsn = "F";
        this.commAdminData.trendsMtsn = 0;
        this.commAdminData.showMonthDetail = "F";
        this.commAdminData.showYearMonth = "F";
        this.commAdminData.periodsYearMonth = 12;
        this.commAdminData.showCaSummary = "F";
        this.commAdminData.periodsCaSummary = 12;
        this.commAdminData.showNcSummary = "F";
        this.commAdminData.periodsNcSummary = 12;
        this.commAdminData.showDelvryWindow = "F";
        this.commAdminData.show6MonthTrend = "F";
        this.commAdminData.periods6MonthTrend = 12;
        this.commAdminData.showBlendedRating = "F";
        this.commAdminData.periodsBlendedRating = 12;
        this.commAdminData.showDeliveryDtl = "F";
        this.commAdminData.periodsDeliveryDtl = 12;
        this.commAdminData.showEarly = "F";
        this.commAdminData.showLate = "F";
        this.commAdminData.showOntime = "F";
        this.commAdminData.showGoalsMtsn = "F";
        this.commAdminData.goalsMtsn = 0;

        //Chart Variables
        this.commAdminData.showDelvryChart = "F";
        this.commAdminData.periodsDelvryChart = 12;
        this.commAdminData.prfmChartAvgLbl = "";
        this.commAdminData.showQualityChart = "F";
        this.commAdminData.periodsQualityChart = 12;
        this.commAdminData.useAsPortalDefault = "F";

        //Closing variables
        this.commAdminData.showCompClose = "F";
        this.commAdminData.compClose = "";
        this.commAdminData.showAuthor = "F";
        this.commAdminData.author = "";
        this.commAdminData.showAuthTitle = "F";
        this.commAdminData.authTitle = "";
        this.commAdminData.showCloseMtsn = "F";
        this.commAdminData.closeMtsn = 0;
        this.commAdminData.dfltLinesFooter = "";

        //General varaibles
        this.commAdminData.srVendorLetterPk = "";
        this.commAdminData.revisedBy = "";
        this.commAdminData.revisionDate = "";
        this.commAdminData.showGoalSummary = "F";
    }

}

type commAdminDataType = {
    //Main Page Variables
    configName?: string;
    businessUnit?: string;

    //Header variables
    dfltLinesHeader?: string;
    showAddressMtsn?: string;
    addressMtsn?: number;

    //Introduction Variables
    showAttention?: string;
    attention?: string;
    showIntroMtsn?: string;
    introMtsn?: number;
    showTodaysDate?: string;
    showSubjectLine?: string;
    subjectLine?: string;
    showSalutation?: string;
    salutation?: string;
    showReportTitle?: string;
    reportTitle?: string;
    showRangeLbl?: string;
    rangeLbl?: string;
    showAddressLbl?: string;
    showSupplierLbl?: string;

    // Bodytext Variables
    showTrendsMtsn?: string;
    trendsMtsn?: number;
    showMonthDetail?: string;
    showYearMonth?: string;
    periodsYearMonth?: number;
    showCaSummary?: string;
    periodsCaSummary?: number;
    showNcSummary?: string;
    periodsNcSummary?: number;
    showDelvryWindow?: string;
    show6MonthTrend?: string;
    periods6MonthTrend?: number;
    showBlendedRating?: string;
    periodsBlendedRating?: number;
    showDeliveryDtl?: string;
    periodsDeliveryDtl?: number;
    showEarly?: string;
    showLate?: string;
    showOntime?: string;
    showGoalsMtsn?: string;
    goalsMtsn?: number;

    //Chart Variables
    showDelvryChart?: string;
    periodsDelvryChart?: number;
    prfmChartAvgLbl?: string;
    showQualityChart?: string;
    periodsQualityChart?: number;
    useAsPortalDefault?: string;

    //Closing variables
    showCompClose?: string;
    compClose?: string;
    showAuthor?: string;
    author?: string;
    showAuthTitle?: string;
    authTitle?: string;
    showCloseMtsn?: string;
    closeMtsn?: number;
    dfltLinesFooter?: string;

    //General varaibles
    srVendorLetterPk: string;
    revisedBy: string;
    revisionDate: string;
    showGoalSummary: string;
}

type letterSetupQmDataType = {
    configName?: string;
    businessUnit?: string;
    srVendorLetterPk?: string;
    showPoDelivery?: string;
    showPoDeliveryOntime?: string;
    showPoDeliveryEarly?: string;
    showPoDeliveryLate?: string;
    showPoDeliveryOutstanding?: string;
    periodsPoDelivery?: number;
}

type commAdminMemoDataType = {
    configName: string;
    addressText?: string;
    updateAddressText?: boolean;
    introText?: string;
    updateIntroText?: boolean;
    trendsText?: string;
    updateTrendsText?: boolean;
    goalsText?: string;
    updateGoalsText?: boolean;
    closeText?: string;
    updateCloseText?: boolean;

}