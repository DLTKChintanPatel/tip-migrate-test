// LINT_TAG FC380E9159EE6E8C6A8E1D23241BFA109CE04458E727C9730B1BFA1F4D27B608
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFind/workCenterFind.controller';
import { openProcedureCodeFindForm } from '../../common/procedureCodeFindForm/procedureCodeFindForm.controller';
import { openAssetStatusFindForm } from '../../common/assetStatusFindForm/assetStatusFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetCategoryFindForm } from '../../common/assetCategoryFindForm/assetCategoryFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import moment from 'moment';

class gtPMScheduleController extends CodeMaintenanceController {
    constructor(gtPMScheduleService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('gtPMSchedule', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtPMScheduleService = gtPMScheduleService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.record = {};
        this.messageDialogBoxService = messageDialogBoxService;
        /* Initial reportType for download form selector (*.xls or *.pdf) */
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.groupBy = "S";
            this.record.reportSelection = "D";
            this.record.reportOption = "P";
            this.record.orderBy = "D";
            this.record.useToolFilter = true;
            this.record.filterArticle = true;
            this.record.filterWeekly = true;
            this.record.filterMonthly = true;
            this.record.filterSemiAnnual = true;
            this.record.filterAnnual = true;
            this.record.filterUses = true;
            this.record.filterInterval = true;
            this.record.filterQuarterly = true;
            this.record.dateCreatedFrom = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() + 30);
            this.record.dateCreatedTo = toDate;
            this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        }
    }

    isValid(record) {
        if (moment(record.dateCreatedFrom).isAfter(record.dateCreatedTo)) {
            return false;
        }
        return true;
    }

    triggerReport() {
        this.fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.isValid(this.record)) {
            this.domain.downloadReportScope = this;
            angular.element('#downloadCommentsModel').modal('show');
        } else {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadReport () {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('POST', 'gt/gtPmSchedule', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport () {
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        let params = {
            "dateCreatedFrom":  this.record.dateCreatedFrom,
            "dateCreatedTo":    this.record.dateCreatedTo,
            "toolNum":          this.record.toolNum ? this.record.toolNum : "",
            "toolNumDesc":      this.record.toolNumDesc ? this.record.toolNumDesc : "",
            "category":         this.record.category ? this.record.category : "",
            "location":         this.record.location ? this.record.location : "",
            "gtStatusCode":     this.record.gtStatusCode ? this.record.gtStatusCode : "",
            "commRefNum":       this.record.commRefNum ? this.record.commRefNum : "",
            "workCenter":       this.record.workCenter ? this.record.workCenter : "",
            "locationCode":     this.record.locationCode ? this.record.locationCode : "",
            "gtype":            this.record.gtype ? this.record.gtype : "",
            "stockRoom":        this.record.stockRoom ? this.record.stockRoom : "",
            "useToolFilter":    this.record.useToolFilter,
            "filterArticle":    this.record.filterArticle,
            "filterWeekly":     this.record.filterWeekly,
            "filterMonthly":    this.record.filterMonthly,
            "filterQuarterly":  this.record.filterQuarterly,
            "filterSemiAnnual": this.record.filterSemiAnnual,
            "filterAnnual":     this.record.filterAnnual,
            "filterUses":       this.record.filterUses,
            "filterInterval":   this.record.filterInterval,
            "reportSelection":  this.record.reportSelection,
            "reportOption":     this.record.reportOption,
            "orderBy":          this.record.orderBy,
            "businessUnit":     this.userData.businessUnit,
            "isReportTypePDF":  this.domain.reportType.value == "PDF"
        };

        return params;
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "GT";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.locationCode = data[0].locateCode;
    }

    openAssetTypeFindForm() {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'show' );
        openToolTypeFindForm(this, false, true);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'show' );
        openStockRoomFindForm(this, false, true);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openWorkCenterFindForm() {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(row) {
        this.record.workCenter = row.workCenter;
        angular.element( '#workCenterQuery' ).modal( 'hide' );
    }

    openProcedureCodeFindForm() {
        angular.element( '#ProcedureCodeQuery' ).modal( 'show' );
        openProcedureCodeFindForm(this);
    }

    procedureCodeFindFormGridClickOK(rows) {
        angular.element( '#ProcedureCodeQuery' ).modal( 'hide' );
        if (rows.length > 0) {
            this.record.commRefNum = rows[0].commRefNum;
        }
    }

    openAssetStatusFindForm() {
        angular.element( '#assetStatusQuery' ).modal( 'show' );
        openAssetStatusFindForm(this);
    }

    assetStatusFindFormGridMutipleClickOK(rows) {
        if (rows.length > 0) {
            this.record.gtStatusCode = rows[0].gtStatusCode;
        }
        angular.element( '#assetStatusQuery' ).modal( 'hide' );
    }

    openStockRoomLocationFindForm() {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        openStockRoomLocFindForm(this);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.record.location = rows[0].location;
        }
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.record.toolNum = rows[0].toolNum;
            this.record.toolNumDesc = rows[0].toolNumDesc;
        }
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    openCategoryCodeFindForm() {
        openAssetCategoryFindForm(this, false);
    }

    assetCategoryFindFormGridClickOK(row) {
        if (!this.objectIsEmpty(row)) {
            this.record.category = row.caCategory;
        }
        angular.element('#assetCategoryQuery').modal('hide');
    }
}

export default gtPMScheduleController;
