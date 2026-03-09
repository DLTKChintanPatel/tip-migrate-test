'use strict';

import { ChangeDetectionStrategy, Component, Inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        RouteCodeFindFormComponent,
        ReassigneeFindFormComponent,
        OperationFindFormComponent
    ]
})
export class OperationCodeQueryComponent extends BaseComponentController implements OnInit, OnDestroy {

    operationCodeQueryService : OperationCodeQueryService;
    angularDataService : AngularDataService;
    domain : OperationCodeDomain;
    messageDialogBoxService : MessageDialogBoxService;
    warningMessage = signal<string>("");
    segmentTypeList: any;
    operationMethodList: any;
    reqSfeWitnessList: any;
    launchExternalType = signal<string>("");
    activeRecords = signal<boolean>(true);
    appliesToIp = signal<boolean | null>(null);
    appliesToNc = signal<boolean | null>(null);
    appliesToRouting = signal<boolean | null>(null);
    appliesToSpc: any;
    appliesToTc = signal<boolean | null>(null);
    appliesToMfg = signal<boolean | null>(null);
    useAsDevhistRec = signal<boolean | null>(null);
    opControlFromHost = signal<boolean | null>(null);
    opControlInspection = signal<boolean | null>(null);
    opControlManufacturing = signal<boolean | null>(null);
    opControlOsp = signal<boolean | null>(null);
    reworkStep = signal<boolean | null>(null);
    customDataCaptureEnabled = signal<boolean | null>(null);
    operationCode = signal<string>("");
    operationDesc = signal<string>("");
    routeCode = signal<string>("");
    useForFaiProcessing = signal<boolean | null>(null);
    segmentType = signal<string>("");
    segmentName = signal<string>("");
    defaultSegmentLabel = signal<string>("");
    allowProcessPreReleaseTcm = signal<boolean | null>(null);
    allowGroupOpCompletion = signal<boolean | null>(null);
    reqSfeWitness = signal<string>("");
    planNumber = signal<string>("");
    commonOperation = signal<boolean | null>(null);
    cloneAssociatedSpecInst = signal<boolean | null>(null);
    approvalGroup = signal<string>("");
    inspectApprovalGrp = signal<string>("");
    alwProcOpenActionItem = signal<string>("");
    planRevision: any;
    userData: any;
    approvalGrpField: any;
    drawRedBorder = signal<boolean>(false);
    fromModule: string;
    isReadOnly: boolean;
    parentScope: OperationCodeQueryComponent;
    codeMaintenanceFormViewComponent = viewChild<GenericCodeMaintenanceFormViewComponent>(GenericCodeMaintenanceFormViewComponent);
    routeCodeFindFormComponent = viewChild.required<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);
    personApprovalFindFormComponent = viewChild.required<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);
    operationFindFormComponent = viewChild.required<OperationFindFormComponent>(OperationFindFormComponent);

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

    constructor(operationCodeQueryService : OperationCodeQueryService, angularDataService : AngularDataService, operationcodedomain : OperationCodeDomain, messageDialogBoxService : MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, public dataSegmentService: DataSegmentService, protected router: Router) {
        super("operationCodeQuery", angularDataService, navigationService, operationcodedomain,  tipSharedService, router);
        super.activate();
        this.operationCodeQueryService = operationCodeQueryService;
      //  this.dataSegmentService = datasegmentservice;
        this.domain = operationcodedomain;
        this.warningMessage.set("");
       // this.domain.accessType = "";
        this.angularDataService = angularDataService;
        this.tipSharedService = tipSharedService;

        if (!tipSharedService.stateInfoService.getPreviousState().includes("/app/operationcode")) {
            this.domain.clearDomain();
        }
        if (this.navigationService.getCurrentParams() && this.navigationService.getCurrentParams().accessType) {
            this.domain.accessType = this.navigationService.getCurrentParams().accessType;
        }

        this.nmpOptions = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'N',
            "name": this.lang().NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.lang().NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.lang().NMP_PREVENT
        } ];

        let currentParams = this.navigationService.getCurrentParams();
        if(currentParams.operationCode){
            this.operationCode.set(currentParams.operationCode);
            if(currentParams.planNumber){
                this.planNumber.set(currentParams.planNumber);
                this.planRevision = currentParams.planRevision;
            }
            this.performQuery();
        }

    }

    initializeVariables() {
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.lang());
        this.segmentTypeList = this.segmentTypeList.sort((a, b) => (a.name > b.name) ? 1 : -1);

        this.operationMethodList = [
            { "value": '', "name": this.lang().BLANK },
            { "value": 'I', "name": this.lang().OPERATION_METHOD_IN_PROCESS_INSPECTION },
            { "value": 'N', "name": this.lang().OPERATION_METHOD_NORMAL_MANUFACTURING },
            { "value": 'P', "name": this.lang().OPERATION_METHOD_PARENT_OPERATION },
            { "value": 'S', "name": this.lang().OPERATION_METHOD_SIMPLE_TEST_INSPECTION }
        ]
        this.reqSfeWitnessList = [
            { "value": '', "name": '' },
            { "value": 'N', "name": this.lang().NMP_NO_MESSAGE },
            { "value": 'M', "name": this.lang().WARNING_MESSAGE },
            { "value": 'P', "name": this.lang().PREVENT_MESSAGE }
        ];
        this.launchExternalType.set("");
        this.activeRecords.set(true);
        this.appliesToIp.set(null);
        this.appliesToNc.set(null);
        this.appliesToRouting.set(null);
        this.appliesToSpc = null;
        this.appliesToTc.set(null);
        this.appliesToMfg.set(null);
        this.useAsDevhistRec.set(null);
        this.opControlFromHost.set(null);
        this.opControlInspection.set(null);
        this.opControlManufacturing.set(null);
        this.opControlOsp.set(null);
        this.reworkStep.set(null);
        this.customDataCaptureEnabled.set(null);
        this.operationCode.set("");
        this.operationDesc.set("");
        this.routeCode.set("");
        this.useForFaiProcessing.set(null);
        this.segmentType.set("");
        this.segmentName.set("");
        this.defaultSegmentLabel.set("");
        this.domain.deleteDisable.set(true);
        this.domain.createNewDisable.set(false);
        this.allowProcessPreReleaseTcm.set(null);
        this.allowGroupOpCompletion.set(null);
        this.reqSfeWitness.set("");
        this.planNumber.set("");
        this.commonOperation.set(null);
        this.cloneAssociatedSpecInst.set(null);
        this.approvalGroup.set("");
        this.inspectApprovalGrp.set("");
        this.alwProcOpenActionItem.set("");
        this.domain.usingChildren = false;
    }

    performQuery() {
        let params = {
            "operationCode":             this.operationCode() ? this.operationCode().toUpperCase() : "",
            "operationDesc":             this.operationDesc(),
            "rStatus":                   this.activeRecords() == true ? 'A' : (this.activeRecords() == false ? 'I' : null),
            "appliesToIp":               this.appliesToIp() == true ? 'T' : (this.appliesToIp() == false ? 'F' : null),
            "appliesToRouting":          this.appliesToRouting() == true ? 'T' : (this.appliesToRouting() == false ? 'F' : null),
            "customDataCaptureEnabled":  this.customDataCaptureEnabled() == true ? 'T' : (this.customDataCaptureEnabled() == false ? 'F' : null),
            "segmentType":               this.segmentType(),
            "segmentName":               this.segmentName(),
            "defaultSegmentLabel":       this.defaultSegmentLabel(),
            "appliesToNc":               this.appliesToNc() == true ? 'T' : (this.appliesToNc() == false ? 'F' : null),
            "appliesToTc":               this.appliesToTc() == true ? 'T' : (this.appliesToTc() == false ? 'F' : null),
            "appliesToMfg":              this.appliesToMfg() == true ? 'T' : (this.appliesToMfg() == false ? 'F' : null),
            "businessUnit":              this.userData.businessUnit,
            "useAsDevhistRec":           this.useAsDevhistRec() == true ? 'T' : (this.useAsDevhistRec() == false ? 'F' : null),
            "routeCode":                 this.routeCode(),
            "launchExternalType":        this.launchExternalType(),
            "opControlFromHost":         this.opControlFromHost() == true ? 'T' : (this.opControlFromHost() == false ? 'F' : null),
            "opControlInspection":       this.opControlInspection() == true ? 'T' : (this.opControlInspection() == false ? 'F' : null),
            "opControlManufacturing":    this.opControlManufacturing() == true ? 'T' : (this.opControlManufacturing() == false ? 'F' : null),
            "opControlOsp":              this.opControlOsp() == true ? 'T' : (this.opControlOsp() == false ? 'F' : null),
            "reworkStep":                this.reworkStep() == true ? 'T' : (this.reworkStep() == false ? 'F' : null),
            "useForFaiProcessing":       this.useForFaiProcessing() == true ? 'T' : (this.useForFaiProcessing() == false ? 'F' : null),
            "reqSfeWitness":             this.reqSfeWitness(),
            "planNumber":                this.planNumber() ? Number(this.planNumber()) : null,
            "planRevision":              this.planRevision,
            "commonOperation":           this.commonOperation() === true ? 'T' : (this.commonOperation() === false ? 'F' : null),
            "cloneAssociatedSpecInst":   this.cloneAssociatedSpecInst() === true ? 'T' : (this.cloneAssociatedSpecInst() === false ? 'F' : null),
            "allowProcessPreReleaseTcm": this.allowProcessPreReleaseTcm() === true ? 'T' : (this.allowProcessPreReleaseTcm() === false ? 'F' : null),
            "allowGrpOpCompletion":      this.allowGroupOpCompletion() === true ? 'T' : (this.allowGroupOpCompletion() === false ? 'F' : null),
            "approvalGroup":             this.approvalGroup(),
            "queryLbu":                  this.domain.usingChildren,
            "inspectApprovalGrp":        this.inspectApprovalGrp(),
            "alwProcOpenActionItem":     this.alwProcOpenActionItem()
        };
        this.operationCodeQueryService.getOperationCodeQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage.set(data.message);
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
                if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
                    if (this.domain.operationCodeGridData.length == 1) {
                        this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[0];
                        this.domain.currentRecordIndex = 0;
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedetails'], {});
                    } else {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist'], {});
                    }
                } else if (this.navigationService.getCurrentParams().operationCode && this.domain.operationCodeGridData.length > 0) {
                    this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[0];
                    this.domain.currentRecordIndex = 0;
                    this.navigate(['/app/operationcode/operationcodedetails'], {});

                } else {
                    this.navigate(['/app/operationcode/operationcodelist'], {});
                }
            }
        });
    }

    clear() {
        this.initializeVariables();
    }

    operationMethodSet() {
        if (this.launchExternalType() != 'N') {
            this.reqSfeWitness.set("");
        }
    }
    openRouteCode() {
      //  showModal("#routeCodeQuery");
       // angular.element("#routeCodeQuery").modal("show");
       this.routeCodeFindFormComponent().showFindForm(false);
       // openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        this.routeCode.set(routeCodeSelectedRow[0].routeCode);
    }

    openOperationFindForm() {
        this.operationFindFormComponent().showFindForm(false);
    }

    selectOperationFind(selectRow) {
        hideModal("#OperationFind");
        if (selectRow && selectRow.length > 0) {
            this.operationCode.set(selectRow[0].operationCode);
        }
    }

    openApprovalGroupFindForm(field) {
        this.approvalGrpField = field;
        this.approvalOnly = true;
        this.personApprovalFindFormComponent().showPersonApprovalFindForm(false);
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

