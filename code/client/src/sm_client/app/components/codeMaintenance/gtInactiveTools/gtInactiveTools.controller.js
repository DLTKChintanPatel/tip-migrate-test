// LINT_TAG B441B1A62F2EAD21291B3D9A63A5069D1A9EF0DED9C6BAC976845ECA7973B7D6
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';

class gtInactiveToolsController extends CodeMaintenanceController {
    constructor(gtInactiveToolsService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtInactiveTools', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtInactiveToolsService = gtInactiveToolsService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.screenIsViewOnly = !this.userData.gtData.gtAccessMap.GTfrmGtInactiveToolsRpt245.accessType || this.userData.gtData.gtAccessMap.GTfrmGtInactiveToolsRpt245.accessType != 'E';
        this.record = {};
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
            this.downloadReport();
        } else {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].ENTER_VALID_DATE_RANGE);
            angular.element('#warningMess').modal('show');
        }
    }

    downloadReport () {
        var params = this.prepParamsForReport();
        if (params) {
            this.dataService.printInactiveTools(params).then(result => {
                var contentDispositionHeader = result.headers('Content-Disposition');
                var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                var file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
                this.domain.downloadReportScope = undefined;
                angular.element('#downloadCommentsModel').modal('hide');
            });
        }
    }

    prepParamsForReport () {
        let params = {
            "dateCreatedFrom": this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "dateCreatedTo":   this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            "gtype":           this.record.gtype || "",
            "stockRoom":       this.record.stockRoom || "",
            "businessUnit":    this.userData.businessUnit,
            "activeStatus":    this.record.activeStatus != undefined ? this.record.activeStatus ? 'A' : 'I' : null,
            "showQuery":       this.record.showQuery
        };

        return params;
    }

    openAssetTypeFindForm() {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'show' );
        openToolTypeFindForm(this);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'hide' );
        if (row.length > 0 && !this.screenIsViewOnly) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'show' );
        openStockRoomFindForm(this);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'hide' );
        if (row.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }
}

export default gtInactiveToolsController;
