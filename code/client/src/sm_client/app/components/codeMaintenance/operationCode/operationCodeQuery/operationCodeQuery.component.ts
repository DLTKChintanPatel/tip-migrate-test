// LINT_TAG 66D536C9A05E472AC060B6A1ED65A17B795CAE1EB6A2F3B51FAEAE1947622AE2
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
import BaseComponentController from '../../../baseComponent.controller';

import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { OperationCodeDomain } from '../operationCode.domain';
import { OperationCodeQueryService } from './operationCodeQuery.service';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { DataSegmentService } from '../../dataSegment/dataSegment.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'operation-code-query',
    templateUrl: './operationCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        RouteCodeFindFormComponent,
        ReassigneeFindFormComponent,
        OperationFindFormComponent,
        GenericCodeMaintenanceFormViewComponent
    ],  })
export class OperationCodeQueryComponent extends BaseComponentController implements OnInit, OnDestroy {

    operationCodeQueryService : OperationCodeQueryService;
    angularDataService : AngularDataService;
    vari : any[];
    domain : OperationCodeDomain;
    messageDialogBoxService : MessageDialogBoxService;
    warningMessage:string;
    segmentTypeList: any;
    operationMethodList: any;
    reqSfeWitnessList: any;
    launchExternalType: string;
    activeRecords: boolean;
    appliesToIp : any;
    appliesToNc: any;
    appliesToRouting : any;
    appliesToSpc: any;
    appliesToTc : any;
    appliesToMfg: any;
    useAsDevhistRec: any;
    opControlFromHost: any;
    opControlInspection: any;
    opControlManufacturing: any;
    opControlOsp: any;
    reworkStep: any;
    customDataCaptureEnabled: any;
    operationCode: string;
    operationDesc: string;
    routeCode: string;
    useForFaiProcessing : any;
    segmentType: any;
    segmentName: string;
    allowProcessPreReleaseTcm: any;
    allowGroupOpCompletion: any;
    reqSfeWitness: string;
    planNumber: any;
    commonOperation: any;
    cloneAssociatedSpecInst: any;
    approvalGroup: string;
    inspectApprovalGrp: string;
    alwProcOpenActionItem: string;
    planRevision: any;
    userData: any;
    approvalGrpField: any;
    drawRedBorder: boolean;
    fromModule: string;
    isReadOnly: boolean;
    parentScope: OperationCodeQueryComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(RouteCodeFindFormComponent) routeCodeFindFormComponent : RouteCodeFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) personApprovalFindFormComponent : ReassigneeFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;

    // operationFindFormComponent = new LazyLoadedChildHelper<OperationFindFormComponent>();
    // @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
    //     this.operationFindFormComponent.componentSetter(element);
    // }
    lookupParams: any = { 
        "appliesTo": [],
        "disableAllAppliesToFields" : "T"
     };
    nmpOptions: { id: string; name: any; }[];
    approvalOnly: boolean;

    constructor(operationCodeQueryService : OperationCodeQueryService, angularDataService : AngularDataService, operationcodedomain : OperationCodeDomain, messageDialogBoxService : MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, public dataSegmentService: DataSegmentService, private router: Router) {
        super("operationCodeQuery", angularDataService, navigationService, operationcodedomain,  tipSharedService);
        super.activate();
        this.operationCodeQueryService = operationCodeQueryService;
      //  this.dataSegmentService = datasegmentservice;
        this.domain = operationcodedomain;
        this.warningMessage = "";
       // this.domain.accessType = "";
        this.angularDataService = angularDataService;
        this.tipSharedService = tipSharedService;
        
        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.operationcode")) {
            this.domain.clearDomain();
        }
        if (this.navigationService.getCurrentParams() && this.navigationService.getCurrentParams().accessType) {
            this.domain.accessType = this.navigationService.getCurrentParams().accessType;
        }
        
        this.vari = this.angularDataService.returnLanguage();

        let self1 = this;
        
        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
            self1.vari = this.angularDataService.returnLanguage();
        });

        this.nmpOptions = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];

        let currentParams = this.navigationService.getCurrentParams();
        if(currentParams.operationCode){
            this.operationCode = currentParams.operationCode;
            if(currentParams.planNumber){
                this.planNumber = currentParams.planNumber;
                this.planRevision = currentParams.planRevision;
            }
            this.performQuery();
        }

    }

    initializeVariables() {
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.segmentTypeList = this.segmentTypeList.sort((a, b) => (a.name > b.name) ? 1 : -1);
      
        this.operationMethodList = [
            { "value": '', "name": this.vari[0].BLANK },
            { "value": 'I', "name": this.vari[0].OPERATION_METHOD_IN_PROCESS_INSPECTION },
            { "value": 'S', "name": this.vari[0].OPERATION_METHOD_SIMPLE_TEST_INSPECTION },
            { "value": 'N', "name": this.vari[0].OPERATION_METHOD_NORMAL_MANUFACTURING }
        ]
        this.reqSfeWitnessList = [
            { "value": '', "name": '' },
            { "value": 'N', "name": this.vari[0].NMP_NO_MESSAGE },
            { "value": 'M', "name": this.vari[0].WARNING_MESSAGE },
            { "value": 'P', "name": this.vari[0].PREVENT_MESSAGE }
        ];
        this.launchExternalType = "";
        this.activeRecords = true;
        this.appliesToIp = null;
        this.appliesToNc = null;
        this.appliesToRouting = null;
        this.appliesToSpc = null;
        this.appliesToTc = null;
        this.appliesToMfg = null;
        this.useAsDevhistRec = null;
        this.opControlFromHost = null;
        this.opControlInspection = null;
        this.opControlManufacturing = null;
        this.opControlOsp = null;
        this.reworkStep = null;
        this.customDataCaptureEnabled = null;
        this.operationCode = "";
        this.operationDesc = "";
        this.routeCode = "";
        this.useForFaiProcessing = null;
        this.segmentType = {};
        this.segmentName = "";
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.allowProcessPreReleaseTcm = null;
        this.allowGroupOpCompletion = null;
        this.reqSfeWitness = "";
        this.planNumber = undefined;
        this.commonOperation = null;
        this.cloneAssociatedSpecInst = null;
        this.approvalGroup = "";
        this.inspectApprovalGrp = "";
        this.alwProcOpenActionItem = "";
        this.domain.usingChildren = false;
    }

    performQuery() {
        let params = {
            "operationCode":             this.operationCode ? this.operationCode.toUpperCase() : "",
            "operationDesc":             this.operationDesc,
            "rStatus":                   this.activeRecords == true ? 'A' : (this.activeRecords == false ? 'I' : this.activeRecords),
            "appliesToIp":               this.appliesToIp == true ? 'T' : (this.appliesToIp == false ? 'F' : this.appliesToIp),
            "appliesToRouting":          this.appliesToRouting == true ? 'T' : (this.appliesToRouting == false ? 'F' : this.appliesToRouting),
            "customDataCaptureEnabled":  this.customDataCaptureEnabled == true ? 'T' : (this.customDataCaptureEnabled == false ? 'F' : this.customDataCaptureEnabled),
            "segmentType":               this.segmentType ? this.segmentType.id : "",
            "segmentName":               this.segmentName,
            "appliesToNc":               this.appliesToNc == true ? 'T' : (this.appliesToNc == false ? 'F' : this.appliesToNc),
            "appliesToTc":               this.appliesToTc == true ? 'T' : (this.appliesToTc == false ? 'F' : this.appliesToTc),
            "appliesToMfg":              this.appliesToMfg == true ? 'T' : (this.appliesToMfg == false ? 'F' : this.appliesToMfg),
            "businessUnit":              this.userData.businessUnit,
            "useAsDevhistRec":           this.useAsDevhistRec == true ? 'T' : (this.useAsDevhistRec == false ? 'F' : this.useAsDevhistRec),
            "routeCode":                 this.routeCode,
            "launchExternalType":        this.launchExternalType,
            "opControlFromHost":         this.opControlFromHost == true ? 'T' : (this.opControlFromHost == false ? 'F' : this.opControlFromHost),
            "opControlInspection":       this.opControlInspection == true ? 'T' : (this.opControlInspection == false ? 'F' : this.opControlInspection),
            "opControlManufacturing":    this.opControlManufacturing == true ? 'T' : (this.opControlManufacturing == false ? 'F' : this.opControlManufacturing),
            "opControlOsp":              this.opControlOsp == true ? 'T' : (this.opControlOsp == false ? 'F' : this.opControlOsp),
            "reworkStep":                this.reworkStep == true ? 'T' : (this.reworkStep == false ? 'F' : this.reworkStep),
            "useForFaiProcessing":       this.useForFaiProcessing == true ? 'T' : (this.useForFaiProcessing == false ? 'F' : this.useForFaiProcessing),
            "reqSfeWitness":             this.reqSfeWitness,
            "planNumber":                this.planNumber,
            "planRevision":              this.planRevision,
            "commonOperation":           this.commonOperation === true ? 'T' : (this.commonOperation === false ? 'F' : this.commonOperation),
            "cloneAssociatedSpecInst":   this.cloneAssociatedSpecInst === true ? 'T' : (this.cloneAssociatedSpecInst === false ? 'F' : this.cloneAssociatedSpecInst),
            "allowProcessPreReleaseTcm": this.allowProcessPreReleaseTcm === true ? 'T' : (this.allowProcessPreReleaseTcm === false ? 'F' : this.allowProcessPreReleaseTcm),
            "allowGrpOpCompletion":      this.allowGroupOpCompletion === true ? 'T' : (this.allowGroupOpCompletion === false ? 'F' : this.allowGroupOpCompletion),
            "approvalGroup":             this.approvalGroup,
            "queryLbu":                  this.domain.usingChildren,
            "inspectApprovalGrp":        this.inspectApprovalGrp,
            "alwProcOpenActionItem":     this.alwProcOpenActionItem
        };
        this.operationCodeQueryService.getOperationCodeQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#operationCodeQueryWarningModal");
               // angular.element("#operationCodeQueryWarningModal").modal("show");
            } else {
                if (data.operationCodeList) {
                    this.domain.operationCodeGridData = data.operationCodeList;
                } else {
                    this.domain.operationCodeGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.gridSettings = null;
                this.domain.currentSelectedOperationRecord = {};
                this.domain.showCurrentOperationSelected = false;
                if (this.navigationService.getCurrentState().name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                    if (this.domain.operationCodeGridData.length == 1) {
                        this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[0];
                        this.domain.currentRecordIndex = 0;
                        this.router.navigate([this.navigationService.getRouteForState('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails')]));
                    } else {
                        this.router.navigate([this.navigationService.getRouteForState('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist')]));
                    }
                } else if (this.navigationService.getCurrentParams().operationCode && this.domain.operationCodeGridData.length > 0) {
                    this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[0];
                    this.domain.currentRecordIndex = 0;
                    this.router.navigate([this.navigationService.getRouteForState('app.operationcode.operationcodedetails')]));
                    
                } else {
                    this.router.navigate([this.navigationService.getRouteForState('app.operationcode.operationcodelist')]));
                }
            }
        });
    }

    clear() {
        this.initializeVariables();
    }

    operationMethodSet() {
        if (this.launchExternalType != 'N') {
            this.reqSfeWitness = "";
        }
    }
    openRouteCode() {
      //  showModal("#routeCodeQuery");
       // angular.element("#routeCodeQuery").modal("show");
       this.routeCodeFindFormComponent.showFindForm(false);
       // openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        this.routeCode = routeCodeSelectedRow[0].routeCode;
    }

    openOperationFindForm() {
        this.operationFindFormComponent.showFindForm(false);
    }

    selectOperationFind(selectRow) {
        hideModal("#OperationFind");
        if (selectRow && selectRow.length > 0) {
            this.operationCode = selectRow[0].operationCode;
        }
    }

    openApprovalGroupFindForm(field) {
        this.approvalGrpField = field;
        this.approvalOnly = true;
        this.personApprovalFindFormComponent.showPersonApprovalFindForm(false);
       // openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true);
    }

    approvalGroupClickOk(data) {
        this[this.approvalGrpField] = data.apprGrp;
    }

    ngOnInit(): void {
        super.onInit();
        this.fromModule = "APPROVAL_FIND_FORM";
        this.initializeVariables();
        this.parentScope = this;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    trackTabBy(obj: any) {
        return obj.value;
    }
    
}

