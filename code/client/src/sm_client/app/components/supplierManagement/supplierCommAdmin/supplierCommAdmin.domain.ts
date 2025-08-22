// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import {Injectable} from '@angular/core';
import {GridComponent} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {DomainEventTypes, TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {CustomTabInfoListSettings} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {SrVendorLetter} from "src/sm_client/app/common/dataservice/domain/srVendorLetter.model";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type SupplierCommAdminDomainEventTypes = DomainEventTypes;

@Injectable({
    providedIn: 'root',
})
export class SupplierCommAdminDomain implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (SrVendorLetter) [];
    recordEdited: boolean;
    currentSelectedRecord: SrVendorLetter;
    originalGridData: (SrVendorLetter) [];
    newRecord: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    commAdminMemoData: (CommAdminMemoDataType);
    letterSetupQmData: (LetterSetupQmDataType);
    origCommAdminData: any;
    letterSetupData: any;
    origCommAdminMemoData: any;
    origLetterSetupQmData: any;
    customTabSettings: CustomTabInfoListSettings;
    mtsnFlagMap = new Map<string, string>();

    constructor() {
        this.menuAccessKey = 'SRfrmSrLetterText468';
        this.tabInfoList = this.getCustomTabInfoList();
        this.prepareMtsnFlagMap();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    getCustomTabInfoList() {
        return [
            {
                "name": "letterlist",
                "url": "app.suppliermanagement.suppliercommadmin.letterlist",
                "title": "LETTER_LIST"
            },
            {
                "name": "header",
                "url": "app.suppliermanagement.suppliercommadmin.header",
                "title": "HEADER"
            },
            {
                "name": "introduction",
                "url": "app.suppliermanagement.suppliercommadmin.introduction",
                "title": "INTRODUCTION"
            },
            {
                "name": "bodytext",
                "url": "app.suppliermanagement.suppliercommadmin.bodytext",
                "title": "BODY"
            },
            {
                "name": "chart",
                "url": "app.suppliermanagement.suppliercommadmin.chart",
                "title": "CHART"
            },
            {
                "name": "closing",
                "url": "app.suppliermanagement.suppliercommadmin.closing",
                "title": "CLOSING"
            }
        ]
    }

    clear() {
        this.letterSetupQmData = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.origCommAdminData = {};
        this.letterSetupData = [];
        this.origCommAdminMemoData = {};
        this.origLetterSetupQmData = {};
        this.gridSettings = {};
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        this.commAdminMemoData = {};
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

    setOriginalGridData(originalGridData: SrVendorLetter[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: SrVendorLetter[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: SrVendorLetter) {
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

    getAvailablePeriods() {
        return [1, 3, 6, 12, 24];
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
        this.letterSetupQmData.srVendorLetterPk = null;
        this.letterSetupQmData.showPoDelivery = "F";
        this.letterSetupQmData.showPoDeliveryOntime = "F";
        this.letterSetupQmData.showPoDeliveryEarly = "F";
        this.letterSetupQmData.showPoDeliveryLate = "F";
        this.letterSetupQmData.showPoDeliveryOutstanding = "F";
        this.letterSetupQmData.periodsPoDelivery = 12;
    }

    resetCommAdminData() {
        //Main Page Variables
        this.currentSelectedRecord.configName = "";
        this.currentSelectedRecord.businessUnit = "";

        //Header variables
        this.currentSelectedRecord.dfltLinesHeader = null;
        this.currentSelectedRecord.showAddressMtsn = "F";
        this.currentSelectedRecord.addressMtsn = 0;

        //Introduction Variables
        this.currentSelectedRecord.showAttention = "F";
        this.currentSelectedRecord.attention = "";
        this.currentSelectedRecord.showIntroMtsn = "F";
        this.currentSelectedRecord.introMtsn = 0;
        this.currentSelectedRecord.showTodaysDate = "F";
        this.currentSelectedRecord.showSubjectLine = "F";
        this.currentSelectedRecord.subjectLine = "";
        this.currentSelectedRecord.showSalutation = "F";
        this.currentSelectedRecord.salutation = "";
        this.currentSelectedRecord.showReportTitle = "F";
        this.currentSelectedRecord.reportTitle = "";
        this.currentSelectedRecord.showRangeLbl = "F";
        this.currentSelectedRecord.rangeLbl = "";
        this.currentSelectedRecord.showAddressLbl = "F";
        this.currentSelectedRecord.showSupplierLbl = "F";

        // Bodytext Variables
        this.currentSelectedRecord.showTrendsMtsn = "F";
        this.currentSelectedRecord.trendsMtsn = 0;
        this.currentSelectedRecord.showMonthDetail = "F";
        this.currentSelectedRecord.showYearMonth = "F";
        this.currentSelectedRecord.periodsYearMonth = 12;
        this.currentSelectedRecord.showCaSummary = "F";
        this.currentSelectedRecord.periodsCaSummary = 12;
        this.currentSelectedRecord.showNcSummary = "F";
        this.currentSelectedRecord.periodsNcSummary = 12;
        this.currentSelectedRecord.showDelvryWindow = "F";
        this.currentSelectedRecord.show6MonthTrend = "F";
        this.currentSelectedRecord.periods6MonthTrend = 12;
        this.currentSelectedRecord.showBlendedRating = "F";
        this.currentSelectedRecord.periodsBlendedRating = 12;
        this.currentSelectedRecord.showDeliveryDtl = "F";
        this.currentSelectedRecord.periodsDeliveryDtl = 12;
        this.currentSelectedRecord.showEarly = "F";
        this.currentSelectedRecord.showLate = "F";
        this.currentSelectedRecord.showOntime = "F";
        this.currentSelectedRecord.showGoalsMtsn = "F";
        this.currentSelectedRecord.goalsMtsn = 0;

        //Chart Variables
        this.currentSelectedRecord.showDelvryChart = "F";
        this.currentSelectedRecord.periodsDelvryChart = 12;
        this.currentSelectedRecord.prfmChartAvgLbl = "";
        this.currentSelectedRecord.showQualityChart = "F";
        this.currentSelectedRecord.periodsQualityChart = 12;
        this.currentSelectedRecord.useAsPortalDefault = "F";

        //Closing variables
        this.currentSelectedRecord.showCompClose = "F";
        this.currentSelectedRecord.compClose = "";
        this.currentSelectedRecord.showAuthor = "F";
        this.currentSelectedRecord.author = "";
        this.currentSelectedRecord.showAuthTitle = "F";
        this.currentSelectedRecord.authTitle = "";
        this.currentSelectedRecord.showCloseMtsn = "F";
        this.currentSelectedRecord.closeMtsn = 0;
        this.currentSelectedRecord.dfltLinesFooter = null;
        this.currentSelectedRecord.showPrimaryInternalContract = "F";

        //General varaibles
        this.currentSelectedRecord.srVendorLetterPk = null;
        this.currentSelectedRecord.revisedBy = "";
        this.currentSelectedRecord.revisionDate = "";
        this.currentSelectedRecord.showGoalSummary = "F";
    }

    prepareMtsnFlagMap(): void {
        this.mtsnFlagMap.set("addressMtsn", "updateAddressText");
        this.mtsnFlagMap.set("introMtsn", "updateIntroText");
        this.mtsnFlagMap.set("trendsMtsn", "updateTrendsText");
        this.mtsnFlagMap.set("goalsMtsn", "updateGoalsText");
        this.mtsnFlagMap.set("closeMtsn", "updateCloseText");
    }
}

type LetterSetupQmDataType = {
    configName?: string;
    businessUnit?: string;
    srVendorLetterPk?: number;
    showPoDelivery?: string;
    showPoDeliveryOntime?: string;
    showPoDeliveryEarly?: string;
    showPoDeliveryLate?: string;
    showPoDeliveryOutstanding?: string;
    periodsPoDelivery?: number;
}

type CommAdminMemoDataType = {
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