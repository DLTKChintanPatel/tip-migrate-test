// LINT_TAG 44EDE4547279E7718160978621C27BDBF46E4587D407B8B1C45AEDBA9E1D98A6
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';

class ncReportsParetoController extends ncReportsController {
    constructor(ncReportsParetoService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncReportsPareto', dataService, ncprocessreporttypedomain, ncReportsParetoService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncReportsParetoService = ncReportsParetoService;
        this.record = [];
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180)
        this.record.dateCreatedFrom = fromDate;
        this.setupReport();
        this.activate();

        angular.element("#date-created").daterangepicker({
            opens: 'left'
        }, (start, end, label) => {
            this.record.dateCreatedFrom = start.toDate();
            this.record.dateCreatedTo = end.toDate();
        });
    }

    activate(){
        $('#date-created').daterangepicker({ startDate: this.record.dateCreatedFrom, endDate: this.record.dateCreatedTo });

        this.ncTypes = [];
        this.ncReportsParetoService.getNcTypeList( "", "" )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypes = data.ncTypeList;
                    this.record.ncType = data.ncTypeList;
                }
            } );
    }

    triggerReport(){
        this.downloadReport();
    }

    downloadReport () {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }


    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'nc/pareto';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }

    
    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForReport () {
        let status = [];
        for(var i = 0; i < this.record.ncStatus.length; i++){
            status.push(this.record.ncStatus[i].value);
        }

        let type = [];
        for(var i = 0; i < this.record.ncType.length; i++){
            type.push(this.record.ncType[i].value);
        }

        let params = {
            ncType: type,
            dateCreatedFrom: this.record.dateCreatedFrom,
            dateCreatedTo: this.record.dateCreatedTo,
            ncNumber: this.record.ncNumber != undefined ? this.record.ncNumber : "",
            ncPn: this.record.ncPn != undefined ? this.record.ncPn : "",
            ncCommodity: this.record.ncCommodity != undefined ? this.record.ncCommodity : "",
            ncLocation: this.record.ncLocation != undefined ? this.record.ncLocation : "",
            whoModified: this.record.whoModified != undefined ? this.record.whoModified : "",
            ncDeptResp: this.record.ncDeptResp != undefined ? this.record.ncDeptResp : "",
            ncRecNum: this.record.ncRecNum != undefined ? this.record.ncRecNum : "",
            ncPo: this.record.ncPo != undefined ? this.record.ncPo : "",
            //ncLn: this.record.ncLn != undefined ? this.record.ncLn : null,
            ncSupplier: this.record.ncSupplier != undefined ? this.record.ncSupplier : "",
            ncFactoryCode: this.record.ncFactoryCode != undefined ? this.record.ncFactoryCode : "",
            customerNumber: this.record.customerNumber != undefined ? this.record.customerNumber : "",
            operationCode: this.record.operationCode != undefined ? this.record.operationCode : "",
            minPareto: this.record.minPareto,
            ncContract: this.record.ncContract != undefined ? this.record.ncContract : "",
            ncProject: this.record.ncProject != undefined ? this.record.ncProject : "",
            ncPriority: this.record.ncPriority != undefined ? this.record.ncPriority : "",
            ncProgramcode: this.record.ncProgramcode != undefined ? this.record.ncProgramcode : "",
            workOrder: this.record.workOrder != undefined ? this.record.workOrder : "",
            workCenter: this.record.workCenter != undefined ? this.record.workCenter : "",
            processCode: this.record.processCode != undefined ? this.record.processCode : "",
            ncStatus: status,
            lineDefectCode: this.record.lineDefectCode != undefined ? this.record.lineDefectCode : "",
            lineDefectLocation: this.record.lineDefectLocation != undefined ? this.record.lineDefectLocation : "",
            lineDispositionCode: this.record.lineDispositionCode != undefined ? this.record.lineDispositionCode : "",
            lineCauseCode: this.record.lineCauseCode != undefined ? this.record.lineCauseCode : "",
            lineComplaintCode: this.record.lineComplaintCode != undefined ? this.record.lineComplaintCode : "",
            lineProcessCode: this.record.lineProcessCode != undefined ? this.record.lineProcessCode : "",
            lineSubassy: this.record.lineSubassy != undefined ? this.record.lineSubassy : "",
            reportOption: this.record.reportOption,
            reportStyle: this.record.reportStyle,
            paretoOption: this.record.paretoOption,
            groupBy: this.record.groupBy,
            businessUnit: this.userData.businessUnit,
        };

        return params;
    }

    setupReport(){
        this.record.reportStyle = "R";
        this.record.paretoOption = "N";
        this.record.groupBy = "partNumber";
        this.record.minPareto = 0;
        this.record.reportOption = "D"
        this.record.ncStatus = [
                {value: 'NEW', text:'{{vm.vari[0].NEW_MULTI_SELECT}}'},
                {value: 'SPR', text:'{{vm.vari[0].SPR_MULTI_SELECT}}'},
                {value: 'WCA', text:'{{vm.vari[0].WCA_MULTI_SELECT}}'},
                {value: 'WPD', text:'{{vm.vari[0].WPD_MULTI_SELECT}}'},
                {value: 'WD', text:'{{vm.vari[0].WD_MULTI_SELECT}}'},
                {value: 'WA', text:'{{vm.vari[0].WA_MULTI_SELECT}}'},
                {value: 'WCL', text:'{{vm.vari[0].WCL_MULTI_SELECT}}'},
                {value: 'CLS', text:'{{vm.vari[0].CLS_MULTI_SELECT}}'},
                {value: 'VD', text:'{{vm.vari[0].VD_MULTI_SELECT}}'}];
    }

    minQuantity(){
        if(!this.record.minPareto){
            this.record.minPareto = 0;
        }
    }


    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.ncLocation = data[0].locateCode;
    }

    openPartFind () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(rowData && rowData[0].partNumber){
            this.record.ncPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.record.ncProgramcode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.record.ncFactoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.record.ncProject = selectedRow[0].project;
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.record.ncContract = selectedRow[0].contract;
    }
    
}

export default ncReportsParetoController;