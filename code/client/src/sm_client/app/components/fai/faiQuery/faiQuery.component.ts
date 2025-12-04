'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FaiCommonController } from '../faiCommon.controller';
import { FaiService } from '../fai.service';
import { FaiDomain } from '../fai.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FaiQueryService } from './faiQuery.service';
import { dateToFrmtDate, dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { FaiDTO } from 'src/sm_client/app/common/dataservice/dto/faiDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

@Component({
    selector: 'fai-query',
	templateUrl: './faiQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        FactoryFindFormComponent,
        LoginIdFindFormComponent
    ],})

export class FaiQueryComponent extends FaiCommonController implements OnInit, OnDestroy, AfterViewInit {    
	partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(element);
    }
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(public faiQueryService: FaiQueryService, public domain: FaiDomain, public faiService: FaiService, public tipSharedService: TipSharedService, public notificationService: NotificationService, router: Router, public angularDataService: AngularDataService) {
        super('faiQuery', faiService, domain, tipSharedService, notificationService, router);

        if (this.userData.moduleId != "SFE") {
            if (this.userData.menuAccessMap.IPfrmIpFirstReceipt121 && this.userData.menuAccessMap.IPfrmIpFirstReceipt121.accessType == 'E') {
                this.domain.userCanEdit = true;
            } else {
                this.domain.userCanEdit = false;
            }
        }

        if (this.userData.moduleId == "SFE") {
            if (this.userData.menuAccessMap.SFEfrmIpFirstReceipt827 && this.userData.menuAccessMap.SFEfrmIpFirstReceipt827.accessType == 'E') {
                this.domain.userCanEdit = true;
            } else {
                this.domain.userCanEdit = false;
            }
        }

        this.domain.userViewOnly = !this.domain.userCanEdit;
        this.domain.recAreActive = false;

        this.loginField = "";

        if ( !this.domain.userData ) {
            this.initQueryData();
        }    
    }

    ngOnInit(): void {
        super.onInit();

        this.faiQueryService.getIpSetup().subscribe( data => {
            if ( data.message ) {
                if ( this.vari[0][data.message] ) {
                    this.warningMessage = this.vari[0][data.message];
                } else {
                    this.warningMessage = data.message;
                }
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipSetup = data.ipSetup;
            }
        } );

        this.faiQueryService.getIpPwAdmin().subscribe( data => {
            if ( data.message ) {
                if ( this.vari[0][data.message] ) {
                    this.warningMessage = this.vari[0][data.message];
                } else {
                    this.warningMessage = data.message;
                }
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipPwadmin = data.ipPwadmin;
            }
        } );

        this.faiQueryService.getIpTypeList().subscribe( data => {
            if ( data.message ) {
                if ( this.vari[0][data.message] ) {
                    this.warningMessage = this.vari[0][data.message];
                } else {
                    this.warningMessage = data.message;
                }
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipTypes = data.types;
                this.domain.processTypesForFAI();
            }
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.activate();
    }

    activate () {
        this.loadFaiUILayout();
    }

    loadFaiUILayout() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView, this.eventView, this.mfgView, this.customerView, this.standardView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.assignViewDataSources( this.criticalView, this.eventView, this.mfgView, this.customerView, this.standardView );
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":         this.domain.userData,
                "bindValue":        "partNumber",
                "ngClickEvent":     this.openPartNumberFindForm.bind(this),
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "maxlength":      20,
                "bindValue":      "partRevision",
                "helpdoc_key":    "PART_REVISION"
            },
            {
                "id":               "workOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":         this.domain.userData,
                "bindValue":        "workOrder",
                "ngClickEvent":     this.openWorkOrderFindForm.bind(this),
                "helpdoc_key":      "WORK_ORDER"
            },
            {
                "id":               "operationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":         this.domain.userData,
                "bindValue":        "operationCode",
                "ngClickEvent":     this.openOperationFind.bind(this),
                "helpdoc_key":      "OPERATION_CODE"
            },
            {
                "id":               "factoryCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "FACTORY_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":         this.domain.userData,
                "bindValue":        "factoryCode",
                "ngClickEvent":     this.openFactoryFind.bind(this),
                "helpdoc_key":      "FACTORY_CODE"
            },
            {
                "id":             "firstDate",
                "elementType":    "date",
                "displayLabelID": "DATE_FAI",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "firstDate",
                "max":            "9999-12-31",
                "helpdoc_key":    "DATE_FIRST_ARTICLE"
            },
            {
                "id":                "partType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "PART_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "partType",
                "dropdownselection": "partTypeChoice",
                "helpdoc_key":       "PART_TYPE"
            },
            {
                "id":             "reviewDate",
                "elementType":    "date",
                "displayLabelID": "DATE_REVIEW",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "reviewDate",
                "max":            "9999-12-31",
                "helpdoc_key":    "REVIEW_DATE"
            },
            {
                "id":               "reviewedBy",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "REVIEWED_BY",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":         this.domain.userData,
                "bindValue":        "reviewedBy",
                "ngClickEvent":     this.openLoginIdFindForm.bind(this),
                "helpdoc_key":      "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                "faiType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "FAI_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "faiType",
                "dropdownselection": "faiTypeChoice",
                "helpdoc_key":       "FAI_TYPE"
            },
            {
                "id":                "faiComplete",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "FIRST_ARTICLE_INSPECTION_COMPLETE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "faiComplete",
                "helpdoc_key":       "FAI_COMPLETE"
            },
            {
                "id":                "hardCopy",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "HARD_COPY_PRINTOUT_ON_FILE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "hardCopy",
                "helpdoc_key":       "HARD_COPY_ON_FILE"
            }
        ];

        this.eventView = [
            {
                "id":                "designChange",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "DESIGN_CHANGE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "designChange",
                "helpdoc_key":       "DESIGN_CHANGE"
            },
            {
                "id":             "configEffectiveDate",
                "elementType":    "date",
                "displayLabelID": "CONF_EFFECTIVE_DATE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "configEffectiveDate",
            },
            {
                "id":                "productionLapse",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "PRODUCTION_LAPSE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "productionLapse",
                "helpdoc_key":       "PRODUCTION_LAPSE"
            },
            {
                "id":                "naturalManMadeEvent",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "NATURAL_MAN_MADE_EVENT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "naturalManMadeEvent",
                "helpdoc_key":       "NATURAL_MAN_MADE_EVENT"
            },
            {
                "id":                "toolingMaterials",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "TOOLING_MATERIALS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "toolingMaterials",
                "helpdoc_key":       'TOOLING_MATERIALS'
            },
            {
                "id":             "faiOther",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "OTHER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "faiOther",
                "max":            "255",
                "helpdoc_key":    "OTHER"
            }
        ];

        this.mfgView = [
            {
                "id":                "mfgSources",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_SOURCES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "mfgSources",
                "helpdoc_key":       "MANUFACTURING_SOURCES"
            },
            {
                "id":                "mfgProcesses",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_PROCESSES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "mfgProcesses",
                "helpdoc_key":       "MANUFACTURING_PROCESSES"
            },
            {
                "id":                "mfgInspMethods",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_INSPECTION_METHODS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "mfgInspMethods",
                "helpdoc_key":       "MANUFACTURING_INSPECTION_METHODS"
            },
            {
                "id":                "mfgLocation",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_LOCATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "mfgLocation",
                "helpdoc_key":       "MANUFACTURING_LOCATION"
            }
        ];

        this.customerView = [
            {
                "id":                "customerApprovalReq",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "CUSTOMER_APPROVAL_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "customerApprovalReq",
                "helpdoc_key":       "CUSTOMER_APPROVAL_REQUIRED"
            },
            {
                "id":                "customerEngEval",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "CUSTOMER_ENGINEERING_EVALUATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "customerEngEval",
                "helpdoc_key":       "CUSTOMER_ENGINEERING_EVALUATION"
            },
            {
                "id":                "customerOversightReq",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "CUSTOMER_OVERSIGHT_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":         this.domain.userData,
                "bindValue":         "customerOversightReq",
                "helpdoc_key":       "CUSTOMER_OVERSIGHT_REQUIRED"
            }
        ];

        this.standardView = [
            {
                "id":             "faiOrgCode",
                "elementType":    "input",
                "displayLabelID": "FAI_SUPPLIER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "faiOrgCode",
                "helpdoc_key":    "FAI_SUPPLIER_CODE"
            },
            {
                "id":             "poNumber",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "poNumber",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "FAI_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "ipsn",
                "helpdoc_key":    "FAI_IDENTIFIER",
                "title":          "INSPECTION_SEQUENCE_NUMBER"
            },
            {
                "id":               "completedBy",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "COMPLETED_BY",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.userData,
                "bindValue":        "completedBy",
                "ngClickEvent":     this.openLoginIdFindForm2.bind(this),
                "helpdoc_key":      "COMPLETED_BY"
            },
            {
                "id":             "dateCompleted",
                "elementType":    "date",
                "displayLabelID": "DATE_COMPLETED",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.userData,
                "bindValue":      "dateCompleted",
                "max":            "9999-12-31",
                "helpdoc_key":    "DATE_COMPLETED"
            }
        ];
    }

    selectTForAny(state: string) {
        return state ? state : null;
    }

    runFaiQuery () {
        let params: FaiDTO = {
            "partNumber"            : this.domain.userData.partNumber,
            "partRevision"          : this.domain.userData.partRevision,
            "workOrder"             : this.domain.userData.workOrder,
            "operationCode"         : this.domain.userData.operationCode,
            "factoryCode"           : this.domain.userData.factoryCode,
            "firstDate"             : dateToFrmtDateDetailed(this.domain.userData.firstDate),
            "reviewDate"            : dateToFrmtDate(this.domain.userData.reviewDate),
            "reviewedBy"            : this.domain.userData.reviewedBy,
            "partType"              : this.domain.userData.partType,
            "faiType"               : this.domain.userData.faiType,
            "faiComplete"           : this.selectTForAny(this.domain.userData.faiComplete),
            "hardCopy"              : this.selectTForAny(this.domain.userData.hardCopy),
            "designChange"          : this.selectTForAny(this.domain.userData.designChange),
            "configEffectiveDate"   : dateToFrmtDateDetailed(this.domain.userData.configEffectiveDate),
            "productionLapse"       : this.selectTForAny(this.domain.userData.productionLapse),
            "naturalManMadeEvent"   : this.selectTForAny(this.domain.userData.naturalManMadeEvent),
            "toolingMaterials"      : this.selectTForAny(this.domain.userData.toolingMaterials),
            "mfgSources"            : this.selectTForAny(this.domain.userData.mfgSources),
            "mfgInspMethods"        : this.selectTForAny(this.domain.userData.mfgInspMethods),
            "mfgProcesses"          : this.selectTForAny(this.domain.userData.mfgProcesses),
            "mfgLocation"           : this.selectTForAny(this.domain.userData.mfgLocation),
            "customerApprovalReq"   : this.selectTForAny(this.domain.userData.customerApprovalReq),
            "customerEngEval"       : this.selectTForAny(this.domain.userData.customerEngEval),
            "customerOversightReq"  : this.selectTForAny(this.domain.userData.customerOversightReq),
            "faiOrgCode"            : this.domain.userData.faiOrgCode,
            "faiOther"              : this.domain.userData.faiOther,
            "poNumber"              : this.domain.userData.poNumber,
            "ipsn"                  : this.domain.userData.ipsn,
            "completedBy"           : this.domain.userData.completedBy,
            "dateCompleted"         : dateToFrmtDate(this.domain.userData.dateCompleted)
        }

        // execute/store/goto list
        this.faiQueryService.queryFai(params).subscribe( data => {
            if ( data.message ) {
                if ( this.vari[0][data.message] ) {
                    this.warningMessage = this.vari[0][data.message];
                } else {
                    this.warningMessage = data.message;
                }
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.faiListData = data.faiList;
                this.domain.selectedRow = null;
                this.navigate(['/app/fai/failist']);
            }
        } );
    }

    initQueryData () {
        this.domain.userData = {
            "partTypeChoice": [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ],
            "faiTypeChoice":  [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ]
        };
    }

    clearFaiQuery () {
        // TODO: Fix hlog usage - $log.info( "clearFaiQuery" );
        this.initQueryData();
        this.loadFaiUILayout();
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }
    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        this.domain.userData.partNumber = selectedRows[0].partNumber;
    }
    
    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.loadComponent().then(workOrderFindForm => {
            workOrderFindForm.showFindForm(false, false, 'parent');
        });
    }
    selectWorkOrderFind (selectedRow: WorkOrderFindFormEvent) {
        this.domain.userData.workOrder = selectedRow.workOrder;
    }

    openOperationFind () {
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    selectOperationFind (selectRow: OperationFindFormEvent) {
        this.domain.userData.operationCode = selectRow[0].operationCode;
    }

    openFactoryFind () {
        this.factoryFindForm.loadComponent().then(component => {
            component.showFindForm("IP")
        });
    }
    factoryFindFormGridClickOK (selectedRows: FactoryFindFormEvent) {
        this.domain.userData.factoryCode = selectedRows[0].factoryCode;
    }

    openLoginIdFindForm() {
        this.loginField = "reviewedBy";
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }
    openLoginIdFindForm2() {
        this.loginField = "completedBy";
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }
    loginIdFindFormGridClickOK (selectedRows: LoginIdFindFormEvent) {
        this.domain.userData[this.loginField] = selectedRows[0].loginId;
    }
}// Missing CommonModule export
