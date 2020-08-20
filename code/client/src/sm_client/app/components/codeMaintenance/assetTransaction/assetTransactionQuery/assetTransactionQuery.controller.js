// LINT_TAG 799DBE348FA2FFED93024C172E58D4F1278B449118E071F228D4E19AF019A892
'use strict';
import $log from 'hlog';
import AssetTransactionController from '../assetTransaction.controller';
import { openToolTypeFindForm } from '../../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openStockRoomLocFindForm } from '../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openStockRoomFindForm } from '../../../common/stockRoomFindForm/stockRoomFindForm.controller';
class AssetTransactionQueryController extends AssetTransactionController {
    constructor(assetTransactionQueryService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope, $location, $timeout, assettransactionservice) {
        super(assetTransactionQueryService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetTransactionQueryService = assetTransactionQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetTransactionService = assettransactionservice;
        this.domain = assettransactiondomain;
        this.domain.queryData = {
            "InEmp":                 "",
            "outEmp":                "",
            "toolNum":               "",
            "toolType":              "",
            "outEmpSupr":            "",
            "primaryLocContact":     "",
            "secondaryLocContact":   "",
            "alternateLocContact":   "",
            "primaryStkRmLocCnt":    "",
            "secondaryStkRmLocCnt":  "",
            "alternateStkRmLocCnt":  "",
            "transStatus":           "",
            "chkOutStkRoom":         "",
            "chkInStkRoom":          "",
            "custodian":             "",
            "dateExpectedRtn":       "",
            "workOrder":             "",
            "project":               "",
            "contract":              "",
            "factoryCode":           "",
            "workdCenter":           "",
            "locationCode":          "",
            "programCode":           "",
            "parentToolNum":         "",
            "dtChkOut":              "",
            "dtChkIn":               "",
            "chkOutStkRoomLocation": "",
            "chkInStkRoomLocation":  "",
            "workShift":             "",
            "empChkTrans":           "",
            "supplierChkTrans":      "",
            "transfers":             "",
            "custChkTrans":          "",
            "supplier":              "",
            "inToolType":            "",
            "outToolType":           "",
            "customer":              !this.userData.restrictCustomer ? "" : this.userData.restrictCustomer,
            "owningContract":        "",
            "receivingDoc":          "",
            "authDoc":               "",
            "headerSNo":             "",
            "dtAuthDoc":             "",
            "dtContractPosted":      "",

        };
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        if (this.userData.restrictCustomer) {
            this.domain.queryData.customer = this.userData.restrictCustomer;
        }
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            //category: this.domain.queryData.category,
            //categoryDesc: this.domain.queryData.categoryDesc,
            //status: this.domain.active == true ? "A" : "I",
            //businessUnit: this.userData.businessUnit,
            "businessUnit": this.userData.businessUnit,
        };
        this.listAssetTransaction( params )
            .then( data => {
                $log.info( 'listAssetTransaction: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetTransactionQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtCustTransResposesList;
                    for (let item of this.domain.originalGridData) {
                        item.outDate = this.frmtDateToDate(item.outDate);
                        item.inDate = this.frmtDateToDate(item.inDate);
                        item.dueDate = this.frmtDateToDate(item.dueDate);
                        item.contractAuthDate = this.frmtDateToDate(item.contractAuthDate);
                        item.contractDate = this.frmtDateToDate(item.contractDate);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
    openToolTypeFindForm() {
        angular.element('#toolTypeFindFormQuery').modal('show');
        openToolTypeFindForm(this);
    }
    toolTypeFindFormGridClickOK(res) {
        angular.element('#toolTypeFindFormQuery').modal('hide');
        this.domain.queryData.toolType = res.toolType;
    }
    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm( this );
    }
    assetNumberFindFormGridClickOK(data) {
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
        this.record.toolNum = data[0].toolNum;
    }
    openLoginIdFindForm_InEmp() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.InEmp != undefined)
            this.flag_inEmp = true;
        else
            this.flag_inEmp = true;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_OutEmp() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.outEmp != undefined)
            this.flag_outEmp = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = true;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_EmpSupr() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.outEmpSupr != undefined)
            this.flag_empSupr = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = true;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_PrimaryLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.primaryLocContact != undefined)
            this.flag_prmLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = true;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_SecondaryLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.secondaryLocContact != undefined)
            this.flag_secLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = true;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_AlternateLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.alternateLocContact != undefined)
            this.flag_altLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = true;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_primaryStkRmLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.primaryStkRmLocCnt != undefined)
            this.flag_prmstkLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = true;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_secondaryStkRmLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.secondaryStkRmLocCnt != undefined)
            this.flag_secstkLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = true;this.flag_altstkLocCnt = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm_alternateStkRmLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.alternateStkRmLocCnt != undefined)
            this.flag_altstkLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = true;
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(res) {
        angular.element('#loginIdQuery').modal('hide');
        // this.domain.queryData.InEmp=res[0].loginId;
        if (this.domain.queryData.InEmp == '' || (this.domain.queryData.InEmp == undefined && this.flag_inEmp == true))
            this.domain.queryData.InEmp = res[0].loginId;
        else if (this.domain.queryData.InEmp != undefined && this.flag_inEmp == true)
            this.domain.queryData.InEmp = res[0].loginId;
        else if (this.domain.queryData.outEmp == '' || (this.domain.queryData.outEmp == undefined && this.flag_outEmp == true))
            this.domain.queryData.outEmp = res[0].loginId;
        else if (this.domain.queryData.outEmp != undefined && this.flag_outEmp == true)
            this.domain.queryData.outEmp = res[0].loginId;
        else if (this.domain.queryData.outEmpSupr == '' || (this.domain.queryData.outEmpSupr == undefined && this.flag_empSupr == true))
            this.domain.queryData.outEmpSupr = res[0].loginId;
        else if (this.domain.queryData.outEmpSupr != undefined && this.flag_empSupr == true)
            this.domain.queryData.outEmpSupr = res[0].loginId;
        else if (this.domain.queryData.primaryLocContact == '' || (this.domain.queryData.primaryLocContact == undefined && this.flag_prmLocCnt == true))
            this.domain.queryData.primaryLocContact = res[0].loginId;
        else if (this.domain.queryData.primaryLocContact != undefined && this.flag_prmLocCnt == true)
            this.domain.queryData.primaryLocContact = res[0].loginId;
        else if (this.domain.queryData.secondaryLocContact == '' || (this.domain.queryData.secondaryLocContact == undefined && this.flag_secLocCnt == true))
            this.domain.queryData.secondaryLocContact = res[0].loginId;
        else if (this.domain.queryData.secondaryLocContact != undefined && this.flag_secLocCnt == true)
            this.domain.queryData.secondaryLocContact = res[0].loginId;
        else if (this.domain.queryData.alternateLocContact == '' || (this.domain.queryData.alternateLocContact == undefined && this.flag_altLocCnt == true))
            this.domain.queryData.alternateLocContact = res[0].loginId;
        else if (this.domain.queryData.alternateLocContact != undefined && this.flag_altLocCnt == true)
            this.domain.queryData.alternateLocContact = res[0].loginId;
        else if (this.domain.queryData.primaryStkRmLocCnt == '' || (this.domain.queryData.primaryStkRmLocCnt == undefined && this.flag_prmstkLocCnt == true))
            this.domain.queryData.primaryStkRmLocCnt = res[0].loginId;
        else if (this.domain.queryData.primaryStkRmLocCnt != undefined && this.flag_prmstkLocCnt == true)
            this.domain.queryData.primaryStkRmLocCnt = res[0].loginId;
        else if (this.domain.queryData.secondaryStkRmLocCnt == '' || (this.domain.queryData.secondaryStkRmLocCnt == undefined && this.flag_secstkLocCnt == true))
            this.domain.queryData.secondaryStkRmLocCnt = res[0].loginId;
        else if (this.domain.queryData.secondaryStkRmLocCnt != undefined && this.flag_secstkLocCnt == true)
            this.domain.queryData.alternateLocsecondaryStkRmLocCntContact = res[0].loginId;
        else if (this.domain.queryData.alternateStkRmLocCnt == '' || (this.domain.queryData.alternateStkRmLocCnt == undefined && this.flag_altstkLocCnt == true))
            this.domain.queryData.alternateStkRmLocCnt = res[0].loginId;
        else if (this.domain.queryData.alternateStkRmLocCnt != undefined && this.flag_altstkLocCnt == true)
            this.domain.queryData.alternateStkRmLocCnt = res[0].loginId;
    }
    openStockRoomLocFindForm() {
        angular.element('#stockRoomFamilyQuery').modal('show');
        openStockRoomLocFindForm(this);
    }
    stockRoomLocFindFormGridClickOK(res) {
        angular.element('#stockRoomFamilyQuery').modal('hide');
        this.domain.queryData.chkOutStkRoomLocation = res[0].toolType;
        this.domain.queryData.chkOutStkRoomLocation = res[0].toolType;
    }
    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }
    projectFindFormGridClickOK() {
        angular.element('#projectQuery').modal('hide');
    }
    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }
    contractFindFormGridClickOK(res) {
        angular.element('#contractQuery').modal('show');
    }
    openFactoryFindForm() {
        angular.element('#factoryQuery').modal('show');
        openFactoryFindForm(this);
    }
    factoryFindFormGridClickOK(res) {
        angular.element('#factoryQuery').modal('show');
    }
    openWorkCenterFindForm() {
        angular.element('#workCenterQuery').modal('show');
        openWorkCenterFindForm(this);
    }
    workCenterFindFormGridClickOK(res) {
        angular.element('#workCenterQuery').modal('hide');
    }
    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
    }
    locationFindFormGridClickOK(res) {
        angular.element('#locationQuery').modal('hide');
    }
    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }
    supplierFindFormGridClickOK(res) {
        angular.element('#supplierQuery').modal('hide');
    }
    openProgramFindForm() {
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }
    programFindFormGridClickOK(res) {
        angular.element('#programQuery').modal('hide');
    }
    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }
    customerFindFormGridClickOK(res) {
        angular.element('#customerQuery').modal('hide');
    }
    openStockRoomFindForm_chkInStkRoom() {
        this.flag_chkInStkRoom = false;this.flag_chkOutStkRoom = false;
        angular.element("#stockRoomFindFormQuery").modal('show');
        if (this.domain.queryData.chkInStkRoom != undefined)
            this.flag_chkInStkRoom = true;
        else
            this.flag_chkInStkRoom = true;this.flag_chkOutStkRoom = false;
        openStockRoomFindForm(this);
    }
    openStockRoomFindForm_chkOutStkRoom() {
        this.flag_chkInStkRoom = false;this.flag_chkOutStkRoom = false;
        angular.element("#stockRoomFindFormQuery").modal('show');
        if (this.domain.queryData.chkOutStkRoom != undefined)
            this.flag_chkOutStkRoom = true;
        else
            this.flag_chkInStkRoom = false;this.flag_chkOutStkRoom = true;
        openStockRoomFindForm(this);
    }
    stockRoomFindFormGridClickOK(res) {
        angular.element("#stockRoomFindFormQuery").modal('hide');
        //this.domain.queryData.chkInStkRoom
        if (this.domain.queryData.chkOutStkRoom == '' || (this.domain.queryData.chkOutStkRoom == undefined && this.flag_chkOutStkRoom == true))
            this.domain.queryData.chkOutStkRoom = res[0].loginId;
        else if (this.domain.queryData.chkOutStkRoom != undefined && this.flag_chkOutStkRoom == true)
            this.domain.queryData.chkOutStkRoom = res[0].loginId;
        else if (this.domain.queryData.chkInStkRoom == '' || (this.domain.queryData.chkInStkRoom == undefined && this.flag_chkInStkRoom == true))
            this.domain.queryData.chkInStkRoom = res[0].loginId;
        else if (this.domain.queryData.chkInStkRoom != undefined && this.flag_chkInStkRoom == true)
            this.domain.queryData.chkInStkRoom = res[0].loginId;
    }
    listAssetTransaction( params ) {
        return this.dataService.listAssetTransaction(params).then(result => result.data);
    }
}

export default AssetTransactionQueryController;
