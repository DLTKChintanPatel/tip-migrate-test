// LINT_TAG FBCD738C69475AA9BC027C16A2F1DB376806FC6D78EACEEF9F68C8841D01E104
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
        this.record = {};
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.dateCreatedTo = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() - 30);
            this.record.dateCreatedFrom = toDate;
            this.record.activeStatus = true;
        }
    }

    monthDiff(d1, d2) {
        var months;
        months = (d2.getFullYear() - d1.getFullYear()) * 12;
        months -= d1.getMonth() + 1;
        months += d2.getMonth();
        return months <= 0 ? 0 : months;
    }

    triggerReport() {
        let month = this.monthDiff(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        console.log(month);
        if (month >= 0) {
            this.downloadReport();
        } else {
            this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
            angular.element('#warningMess').modal('show');
        }
    }

    downloadReport () {
        // let form = this.constructDownloadForm();
        // form.submit();
        // document.body.removeChild( form );
        // return;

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

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'gt/gtInactiveTools';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );

    //     return form;
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForReport();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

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
        if (row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'show' );
        openStockRoomFindForm(this);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }
}

export default gtInactiveToolsController;
