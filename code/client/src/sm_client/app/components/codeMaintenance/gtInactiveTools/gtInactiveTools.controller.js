// LINT_TAG 44E61DDCC552CD5986EF72BC2FBB81B67C379A0B384EF682EFE9C4392AB3DD15
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

class gtInactiveToolsController extends CodeMaintenanceController {
    constructor(gtInactiveToolsService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtInactiveTools', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtInactiveToolsService = gtInactiveToolsService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.record = {};
        /* Initial reportType for download form selector (*.xls or *.pdf) */
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.dateCreatedTo = new Date();
            let toDate = new Date();
            toDate.setDate(this.record.dateCreatedTo.getDate() - 30);
            this.record.dateCreatedFrom = toDate;
            this.record.activeStatus = true;
        }
    }

    monthDiff(fromDate, toDate) {
        if (!fromDate || !toDate) {
            return -1;
        } else {
            return (toDate - fromDate) / (1000 * 60 * 60 * 24);
        }
    }

    triggerReport() {
        let month = this.monthDiff(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        if (month >= 0) {
            this.domain.downloadReportScope = this;
            angular.element('#downloadCommentsModel').modal('show');
        } else {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].ENTER_VALID_DATE_RANGE);
            angular.element('#warningMess').modal('show');
        }
    }

    downloadReport () {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'gt/gtInactiveTools', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport () {
        let params = {
            "dateCreatedFrom": this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "dateCreatedTo":   this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            "gtype":           this.record.gtype || "",
            "stockRoom":       this.record.stockRoom || "",
            "businessUnit":    this.userData.businessUnit,
            "activeStatus":    this.record.activeStatus != undefined ? this.record.activeStatus ? 'A' : 'I' : null,
            "showQuery":       this.record.showQuery,
            "isReportTypePDF": this.domain.reportType.value == "PDF"
        };

        return params;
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
}

export default gtInactiveToolsController;
