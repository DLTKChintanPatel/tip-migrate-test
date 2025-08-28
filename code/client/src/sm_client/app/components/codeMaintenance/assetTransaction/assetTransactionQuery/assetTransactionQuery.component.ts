// LINT_TAG 6FFEE69ED23B28B2883316942FAAE6445F58070267A13D29C1E824F34CCF282C
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ActivatedRoute } from '@angular/router';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { frmtDateToDate } from '../../../../utils/dateUtils';
import { showModal } from '../../../../utils/htmlComponentUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { AssetFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { ToolTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import {  ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { AssetTransactionComponent } from '../assetTransaction.component';
import { AssetTransactionDomain } from '../assetTransaction.domain';
import { AssetTransactionService } from '../assetTransaction.service';
import { AssetTransactionQueryService } from './assetTransactionQuery.service';
import { StockRoomLocFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { StockRoomFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
@Component({
	selector: 'asset-transaction-query',
    templateUrl: './assetTransactionQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        AssetFamilyFindFormComponent,
        AssetNumberFindFormComponent,
        ToolTypeFindFormComponent,
        LoginIdFindFormComponent,
        ProjectFindFormComponent,
        StockRoomLocFindFormComponent,
        ContractFindFormComponent,
        FactoryFindFormComponent,
        WorkCenterFindFormComponent,
        LocationFindFormComponent,
        SupplierFindFormComponent,
        ProgramFindFormComponent,
        CustomerFindFormComponent,
        StockRoomFindFormComponent
    ],})
export class AssetTransactionQueryComponent extends BaseComponentController implements OnInit, OnDestroy {
    // MIGRATION: StateParams replaced with Angular Router params type
    fromState: any;
    assetTransactionQueryService: AssetTransactionQueryService;
    assetTransactionService: AssetTransactionService;
    domain: AssetTransactionDomain;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    tipSharedService: TipSharedService;
    workOrderMRUValues: string[];
    assetTransactionComponent: AssetTransactionComponent;
    @ViewChild(ToolTypeFindFormComponent) toolTypeFindFormComponent: ToolTypeFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(AssetFamilyFindFormComponent) assetFamilyFindFormcomponent: AssetFamilyFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(StockRoomLocFindFormComponent) stockRoomLocFindFormComponent: StockRoomLocFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild(StockRoomFindFormComponent) stockRoomFindFormComponent: StockRoomFindFormComponent;

    record: any;
    flag_inEmp: boolean;
    flag_outEmp: boolean;
    flag_empSupr: boolean;
    flag_altLocCnt: boolean;
    flag_altstkLocCnt: boolean;
    flag_secstkLocCnt: boolean;
    flag_prmstkLocCnt: boolean;
    flag_prmLocCnt: boolean;
    flag_secLocCnt: boolean;
    flag_chkInStkRoom: boolean;
    flag_chkOutStkRoom: boolean;

    constructor(assetTransactionQueryService: AssetTransactionQueryService, angularDataService: AngularDataService, assetTransactionDomain: AssetTransactionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, assetTransactionService: AssetTransactionService, assetTransactionComponent: AssetTransactionComponent, private activatedRoute: ActivatedRoute){
        super("assetTransactionQuery", angularDataService, navigationService, assetTransactionDomain,  tipSharedService);
        // MIGRATION: UI-Router StateParams replaced with Angular Router params
        this.fromState = this.activatedRoute.snapshot.queryParams;
        this.assetTransactionQueryService = assetTransactionQueryService;
        this.assetTransactionService = assetTransactionService;
        this.domain = assetTransactionDomain;
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.angularDataService = angularDataService;
        this.tipSharedService = tipSharedService;
        this.assetTransactionComponent = assetTransactionComponent;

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
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
  
    ngOnInit(): void {
        super.onInit();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {};
        if (this.userData.restrictCustomer) {
            this.domain.queryData.customer = this.userData.restrictCustomer;
        }
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            //category: this.domain.queryData.category,
            //categoryDesc: this.domain.queryData.categoryDesc,
            //status: this.domain.active == true ? "A" : "I",
            //businessUnit: this.userData.businessUnit,
            "businessUnit": this.userData.businessUnit,
        };
        this.listAssetTransaction( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'listAssetTransaction: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    showModal('#warningMessAssetTransactionQuery');
                   // angular.element('#warningMessAssetTransactionQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtCustTransResposesList;
                    for (let item of this.domain.originalGridData) {
                        item.outDate = frmtDateToDate(item.outDate);
                        item.inDate = frmtDateToDate(item.inDate);
                        item.dueDate = frmtDateToDate(item.dueDate);
                        item.contractAuthDate = frmtDateToDate(item.contractAuthDate);
                        item.contractDate = frmtDateToDate(item.contractDate);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.assetTransactionComponent.navToListTab();
                }
            } );
    }
    openToolTypeFindForm() {
        // angular.element('#toolTypeFindFormQuery').modal('show');
        // openToolTypeFindForm(this);
        this.toolTypeFindFormComponent.showFindForm();
    }
    toolTypeFindFormGridClickOK(res) {
       // angular.element('#toolTypeFindFormQuery').modal('hide');
        this.domain.queryData.toolType = res.toolType;
    }
    openAssetNumberFindForm() {
        // angular.element( '#assetNumberQuery' ).modal( 'show' );
        // openAssetNumberFindForm( this );
        this.assetNumberFindFormComponent.showFindForm();
    }
    assetNumberFindFormGridClickOK(data) {
        //angular.element( '#assetNumberQuery' ).modal( 'hide' );
        this.record.toolNum = data[0].toolNum;
    }
    openLoginIdFindForm_InEmp() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        //  angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.InEmp != undefined)
            this.flag_inEmp = true;
        else
            this.flag_inEmp = true;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_OutEmp() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
       // angular.element('#loginIdQuery').modal('show');
        if (this.domain.queryData.outEmp != undefined)
            this.flag_outEmp = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = true;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_EmpSupr() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
       
        if (this.domain.queryData.outEmpSupr != undefined)
            this.flag_empSupr = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = true;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_PrimaryLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
       
        if (this.domain.queryData.primaryLocContact != undefined)
            this.flag_prmLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = true;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_SecondaryLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
       
        if (this.domain.queryData.secondaryLocContact != undefined)
            this.flag_secLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = true;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_AlternateLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        if (this.domain.queryData.alternateLocContact != undefined)
            this.flag_altLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = true;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_primaryStkRmLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        if (this.domain.queryData.primaryStkRmLocCnt != undefined)
            this.flag_prmstkLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = true;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_secondaryStkRmLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        if (this.domain.queryData.secondaryStkRmLocCnt != undefined)
            this.flag_secstkLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = true;this.flag_altstkLocCnt = false;
        this.loginIdFindFormComponent.showFindForm();
    }
    openLoginIdFindForm_alternateStkRmLocCnt() {
        this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = false;
        if (this.domain.queryData.alternateStkRmLocCnt != undefined)
            this.flag_altstkLocCnt = true;
        else
            this.flag_inEmp = false;this.flag_outEmp = false;this.flag_empSupr = false;
        this.flag_prmLocCnt = false;this.flag_secLocCnt = false;this.flag_altLocCnt = false;
        this.flag_prmstkLocCnt = false;this.flag_secstkLocCnt = false;this.flag_altstkLocCnt = true;
        this.loginIdFindFormComponent.showFindForm();
    }
    loginIdFindFormGridClickOK(res) {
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
        this.stockRoomLocFindFormComponent.showFindForm();
    }
    stockRoomLocFindFormGridClickOK(res) {
        this.domain.queryData.chkOutStkRoomLocation = res[0].toolType;
        this.domain.queryData.chkOutStkRoomLocation = res[0].toolType;
    }
    openProjectFindForm() {
        // angular.element('#projectQuery').modal('show');
        // openProjectFindForm(this);
        this.projectFindFormComponent.showFindForm();
    }
    projectFindFormGridClickOK() {
       // angular.element('#projectQuery').modal('hide');
    }
    openContractFindForm() {
        //angular.element('#contractQuery').modal('show');
        this.contractFindFormComponent.showFindForm();
        //openContractFindForm(this);
    }
    contractFindFormGridClickOK(res) {
       // angular.element('#contractQuery').modal('show');
    }
    openFactoryFindForm() {
       // angular.element('#factoryQuery').modal('show');
       this.factoryFindFormComponent.showFindForm();
        //openFactoryFindForm(this);
    }
    factoryFindFormGridClickOK(res) {
       // angular.element('#factoryQuery').modal('show');
    }
    openWorkCenterFindForm() {
        //angular.element('#workCenterQuery').modal('show');
        this.workCenterFindFormComponent.showFindForm();
        //openWorkCenterFindForm(this);
    }
    workCenterFindFormGridClickOK(res) {
       // angular.element('#workCenterQuery').modal('hide');
    }
    openLocationFindForm() {
       // angular.element('#locationQuery').modal('show');
       this.locationFindFormComponent.showFindForm();
       // openLocationFindForm(this);
    }
    locationFindFormGridClickOK(res) {
       // angular.element('#locationQuery').modal('hide');
    }
    openSupplierFindForm() {
        //angular.element('#supplierQuery').modal('show');
        this.supplierFindFormComponent.showFindForm();
       // openSupplierFindForm(this);
    }
    supplierFindFormGridClickOK(res) {
       // angular.element('#supplierQuery').modal('hide');
    }
    openProgramFindForm() {
       // angular.element('#programQuery').modal('show');
       this.programFindFormComponent.showFindForm();
       // openProgramFindForm(this);
    }
    programFindFormGridClickOK(res) {
       // angular.element('#programQuery').modal('hide');
    }
    openCustomerFindForm() {
        //angular.element('#customerQuery').modal('show');
        this.customerFindFormComponent.showFindForm();
        //openCustomerFindForm(this);
    }
    customerFindFormGridClickOK(res) {
       // angular.element('#customerQuery').modal('hide');
    }
    openStockRoomFindForm_chkInStkRoom() {
        this.flag_chkInStkRoom = false;this.flag_chkOutStkRoom = false;
        //angular.element("#stockRoomFindFormQuery").modal('show');
        if (this.domain.queryData.chkInStkRoom != undefined)
            this.flag_chkInStkRoom = true;
        else
            this.flag_chkInStkRoom = true;this.flag_chkOutStkRoom = false;
            this.stockRoomFindFormComponent.showFindForm();
        //openStockRoomFindForm(this);
    }
    openStockRoomFindForm_chkOutStkRoom() {
        this.flag_chkInStkRoom = false;this.flag_chkOutStkRoom = false;
      // angular.element("#stockRoomFindFormQuery").modal('show');
        if (this.domain.queryData.chkOutStkRoom != undefined)
            this.flag_chkOutStkRoom = true;
        else
            this.flag_chkInStkRoom = false;this.flag_chkOutStkRoom = true;
            this.stockRoomFindFormComponent.showFindForm();
        //openStockRoomFindForm(this);
    }
    stockRoomFindFormGridClickOK(res) {
       // angular.element("#stockRoomFindFormQuery").modal('hide');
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
        return this.angularDataService.listAssetTransaction(params).pipe(map(response => response.body ));
    }
}

