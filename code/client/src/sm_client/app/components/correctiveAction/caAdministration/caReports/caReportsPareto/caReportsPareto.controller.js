// LINT_TAG AE1BD42450D48902C0A9309AD34E697C1D9CE57239A83B8D0DA393BA2F974CA1
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCommodityFindForm } from '../../../../common/commodityFindForm/commodityFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openDepartmentFindForm } from '../../../../common/departmentFindForm/departmentFindForm.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFindForm/workCenterFindForm.controller';

class caReportsParetoController extends caReportsController {
    constructor(caReportsParetoService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caReportsPareto', dataService, careportsdomain, caReportsParetoService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.caReportsParetoService = caReportsParetoService;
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

        this.caTypes = [];
        this.caReportsParetoService.getCaTypeCurrentList()
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.caTypes = data.caTypeList;
                    this.record.caType = angular.copy(data.caTypeList);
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
        var url = this.API_BASE_URL + 'ca/pareto';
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
        for(var i = 0; i < this.record.caStatus.length; i++){
            status.push(this.record.caStatus[i].value);
        }

        let type = [];
        for(var i = 0; i < this.record.caType.length; i++){
            type.push(this.record.caType[i].type);
        }

        let params = {
            caType: type,
            dateCreatedFrom: this.record.dateCreatedFrom,
            dateCreatedTo: this.record.dateCreatedTo,
            //dateCreatedFrom: this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            //dateCreatedTo: this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            caNumber: this.record.caNumber != undefined ? this.record.caNumber : "",
            caPn: this.record.caPn != undefined ? this.record.caPn : "",
            caCommodity: this.record.caCommodity != undefined ? this.record.caCommodity : "",
            caLocation: this.record.caLocation != undefined ? this.record.caLocation : "",
            whoModified: this.record.whoModified != undefined ? this.record.whoModified : "",
            caDeptResp: this.record.caDeptResp != undefined ? this.record.caDeptResp : "",
            caRecNum: this.record.caRecNum != undefined ? this.record.caRecNum : "",
            caPo: this.record.caPo != undefined ? this.record.caPo : "",
            //caLn: this.record.caLn != undefined ? this.record.caLn : null,
            caSupplier: this.record.caSupplier != undefined ? this.record.caSupplier : "",
            caFactoryCode: this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            customerNumber: this.record.customerNumber != undefined ? this.record.customerNumber : "",
            minPareto: this.record.minPareto,
            caContract: this.record.caContract != undefined ? this.record.caContract : "",
            caProject: this.record.caProject != undefined ? this.record.caProject : "",
            caPriority: this.record.caPriority != undefined ? this.record.caPriority : "",
            caProgramcode: this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            workCenter: this.record.workCenter != undefined ? this.record.workCenter : "",
            caStatus: status,
            paretoOption: this.record.paretoOption,
            groupBy: this.record.groupBy,
            showBlank: this.record.showBlank,
            //includeInactive: this.record.includeInactive,
            businessUnit: this.userData.businessUnit,
        };

        if(this.record.caLn != undefined && this.record.caLn != null) {
            params.caLn = this.record.caLn;
        }

        return params;
    }

    setupReport(){
        //this.record.reportStyle = "R";
        this.record.paretoOption = "N";
        this.record.groupBy = "partNumber";
        this.record.minPareto = 0;
        //this.record.reportOption = "D";
        this.record.showBlank = true;
        //this.record.includeInactive = "F";
        this.record.caStatus = [
            {value: 'NEW', text:'{{vm.vari[0].NEW_CA_MULTI_SELECT}}'},
            {value: 'WCA', text:'{{vm.vari[0].WCA_MULTI_SELECT}}'},
            {value: 'WA', text:'{{vm.vari[0].WA_MULTI_SELECT}}'},
            {value: 'WFL', text:'{{vm.vari[0].WFL_MULTI_SELECT}}'},
            {value: 'WCL', text:'{{vm.vari[0].WCL_MULTI_SELECT}}'},
            {value: 'CLS', text:'{{vm.vari[0].CLS_MULTI_SELECT}}'},
            {value: 'VD', text:'{{vm.vari[0].VD_MULTI_SELECT}}'}
        ];
    }

    allOpen() {
        this.record.caStatus = [
            {value: 'NEW', text:'{{vm.vari[0].NEW_CA_MULTI_SELECT}}'},
            {value: 'WCA', text:'{{vm.vari[0].WCA_MULTI_SELECT}}'},
            {value: 'WA', text:'{{vm.vari[0].WA_MULTI_SELECT}}'},
            {value: 'WFL', text:'{{vm.vari[0].WFL_MULTI_SELECT}}'},
            {value: 'WCL', text:'{{vm.vari[0].WCL_MULTI_SELECT}}'}
        ];
    }

    minQuantity(){
        if(!this.record.minPareto){
            this.record.minPareto = 0;
        }
    }


    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.caLocation = data[0].locateCode;
    }

    openPartFind () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(rowData && rowData[0].partNumber){
            this.record.caPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.record.caProgramcode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.record.caFactoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.record.caProject = selectedRow[0].project;
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.record.caContract = selectedRow[0].contract;
    }

    openCommodityFindForm () {
        angular.element( '#commodityQuery' ).modal( 'show' );
        openCommodityFindForm( this );
    }

    commodityFindFormGridClickOK ( selectedRow ) {
        angular.element( '#commodityQuery' ).modal( 'hide' );
        this.record.caCommodity = selectedRow[0].commRefNum;
    }
    
    openReceiverFindForm () {
        angular.element( '#receiverQuery' ).modal( 'show' );
        openReceiverFindForm( this );
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        angular.element( '#receiverQuery' ).modal( 'hide' );
        this.record.caRecNum = selectedRow[0].receiverNum;
    }

    openDepartmentFindForm () {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        this.record.caDeptResp = selectedRow[0].deptNumber;
    }

    openPoNumberFindForm () {
        angular.element( '#poNumberQuery' ).modal( 'show' );
        openPoNumberFindForm( this );
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        this.record.caPo = selectedRow[0].poNumber;
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.record.caSupplier = selectedRow.supplierNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.record.customerNumber = selectedRow[0].customer;
    }

    openWorkCenterFindForm () {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm( this );
    }

    workCenterFindFormGridClickOK ( selectedRow ) {
        angular.element( '#workCenterQuery' ).modal( 'hide' );
        this.record.workCenter = selectedRow.workCenter;
    }
}

export default caReportsParetoController;
