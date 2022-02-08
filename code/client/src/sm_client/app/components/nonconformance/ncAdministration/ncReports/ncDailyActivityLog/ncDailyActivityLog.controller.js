// LINT_TAG E58C9653741E9F5AC86E87864D4EFD58AAA5276AB93C5A6C3E1602E3E0F4BE12
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';
import moment from 'moment';
class ncDailyActivityLogController extends ncReportsController {
    constructor(ncDailyActivityLogService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncDailyActivityLog', dataService, ncprocessreporttypedomain, ncDailyActivityLogService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncDailyActivityLogService = ncDailyActivityLogService;
        this.record = {};
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.activate();
        this.resetFields();
        let self = this;
        $scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    activate() {
        super.activate();
        this.ncTypes = [];
        this.ncDailyActivityLogService.getNcTypeList( "", "" )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypes = data.ncTypeList;
                    this.timeout(() => {
                        this.record.ncType = this.ncTypes.map(ncType => ncType.typeCode);
                    }, 0);
                }
            } );
    }

    isValid(record) {
        if (moment(record.dateFrom).isAfter(record.dateTo)) {
            return false;
        }
        return true;
    }

    downloadReport() {
        if (this.record.dateFrom && this.record.dateTo && !this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        downloadFileFromServer('POST', 'nc/dailyActivityLog', this.prepParamsForReport());
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'nc/dailyActivityLog';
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
        if (this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        let params = {};
        //params.casn = this.casn;
        params.businessUnit = this.userData.businessUnit;
        params.selectedNcType = this.record.ncType;
        params.dateFrom = this.record.dateFrom ? this.dateToFrmtDate(this.record.dateFrom) : null;
        params.dateTo = this.record.dateTo ? this.dateToFrmtDate(this.record.dateTo) : null;
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.ncPn = this.record.partNumber ? this.record.partNumber : "";
        params.ncProgramcode = this.record.programCode ? this.record.programCode : "";
        params.ncFactoryCode = this.record.factoryCode ? this.record.factoryCode : "";
        params.ncProject = this.record.project ? this.record.project : "";
        params.ncContract = this.record.contract ? this.record.contract : "";
        params.ncWhoResp = this.record.assignedTo ? this.record.assignedTo : "";
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        return params;
    }

    resetFields() {
        this.record.locationCode = null;
        this.record.partNumber = null;
        this.record.programCode = null;
        this.record.factoryCode = null;
        this.record.project = null;
        this.record.contract = null;
        this.record.assignedTo = null;

        this.record.dateTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 7);
        this.record.dateFrom = fromDate;
    }

    //Find Form Start
    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.locationCode = data[0].locateCode;
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.record.programCode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.record.factoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.record.project = selectedRow[0].project;
        this.record.contract = selectedRow[0].contract;
        this.record.priorityRating = selectedRow[0].priorityRating;
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.record.contract = selectedRow[0].contract;
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        this.record.assignedTo = data[0].loginId;
    }
    //Find Form End
}

export default ncDailyActivityLogController;