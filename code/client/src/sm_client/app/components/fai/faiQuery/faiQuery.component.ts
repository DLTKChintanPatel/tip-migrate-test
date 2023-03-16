import { FaiDTO } from './../../../common/dataservice/dto/faiDTO.model';
'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FaiCommonController } from '../faiCommon.controller';
import { FaiService } from '../fai.service';
import { FaiDomain } from '../fai.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FaiQueryService } from './faiQuery.service';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from '../../common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiElement } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';

@Component({
    selector: 'fai-list',
	templateUrl: './faiQuery.html'
})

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

    constructor(public faiQueryService: FaiQueryService, 
            public domain: FaiDomain, 
            public faiService: FaiService,
            public tipSharedService: TipSharedService,
            public notificationService: NotificationService) {
        super('faiQuery', faiService, domain, tipSharedService, notificationService);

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

        if ( !this.domain.queryData ) {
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
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    checkBoxToggled(e) {
        triStateCheckBoxToggled(e);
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
                "dataSource":         this.domain.queryData,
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
                "dataSource":     this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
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
                "dataSource":     this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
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
                "dataSource":     this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "faiComplete",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "hardCopy",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "designChange",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":     this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "productionLapse",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "naturalManMadeEvent",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "toolingMaterials",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":     this.domain.queryData,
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "mfgSources",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "mfgProcesses",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "mfgInspMethods",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "mfgLocation",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "customerApprovalReq",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "customerEngEval",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":         this.domain.queryData,
                "bindValue":         "customerOversightReq",
                "ngChangeEvent":    this.checkBoxToggled.bind(this),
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
                "dataSource":     this.domain.queryData,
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
                "dataSource":     this.domain.queryData,
                "bindValue":      "poNumber",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "ipsn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            },
            {
                "id":               "completedBy",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "COMPLETED_BY",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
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
                "dataSource":     this.domain.queryData,
                "bindValue":      "dateCompleted",
                "max":            "9999-12-31",
                "helpdoc_key":    "DATE_COMPLETED"
            }
        ];
    }

    selectTForAny(state) {
        return state ? 'T' : state == false ? 'F' : null;
    }

    runFaiQuery () {
        let params: FaiDTO = {
            "partNumber"            : this.domain.queryData.partNumber,
            "partRevision"          : this.domain.queryData.partRevision,
            "workOrder"             : this.domain.queryData.workOrder,
            "operationCode"         : this.domain.queryData.operationCode,
            "factoryCode"           : this.domain.queryData.factoryCode,
            "firstDate"             : dateToFrmtDateDetailed(this.domain.queryData.firstDate),
            "reviewDate"            : dateToFrmtDateDetailed(this.domain.queryData.reviewDate),
            "reviewedBy"            : this.domain.queryData.reviewedBy,
            "partType"              : this.domain.queryData.partType,
            "faiType"               : this.domain.queryData.faiType,
            "faiComplete"           : this.selectTForAny(this.domain.queryData.faiComplete),
            "hardCopy"              : this.selectTForAny(this.domain.queryData.hardCopy),
            "designChange"          : this.selectTForAny(this.domain.queryData.designChange),
            "configEffectiveDate"   : dateToFrmtDateDetailed(this.domain.queryData.configEffectiveDate),
            "productionLapse"       : this.selectTForAny(this.domain.queryData.productionLapse),
            "naturalManMadeEvent"   : this.selectTForAny(this.domain.queryData.naturalManMadeEvent),
            "toolingMaterials"      : this.selectTForAny(this.domain.queryData.toolingMaterials),
            "mfgSources"            : this.selectTForAny(this.domain.queryData.mfgSources),
            "mfgInspMethods"        : this.selectTForAny(this.domain.queryData.mfgInspMethods),
            "mfgProcesses"          : this.selectTForAny(this.domain.queryData.mfgProcesses),
            "mfgLocation"           : this.selectTForAny(this.domain.queryData.mfgLocation),
            "customerApprovalReq"   : this.selectTForAny(this.domain.queryData.customerApprovalReq),
            "customerEngEval"       : this.selectTForAny(this.domain.queryData.customerEngEval),
            "customerOversightReq"  : this.selectTForAny(this.domain.queryData.customerOversightReq),
            "faiOrgCode"            : this.domain.queryData.faiOrgCode,
            "faiOther"              : this.domain.queryData.faiOther,
            "poNumber"              : this.domain.queryData.poNumber,
            "ipsn"                  : this.domain.queryData.ipsn,
            "completedBy"           : this.domain.queryData.completedBy,
            "dateCompleted"         : dateToFrmtDateDetailed(this.domain.queryData.dateCompleted)
        }

        // execute/store/goto list
        this.faiQueryService.queryFai(params).subscribe( data => {
            if ( data.message ) {
                if ( this.vari[0][data.message] ) {
                    this.warningMessage = this.vari[0][data.message];
                } else {
                    this.warningMessage = data.message;
                }
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.faiListData = data.faiList;
                this.domain.selectedRow = null;
                this.tipSharedService.uiRouter.stateService.go( 'app.fai.failist' );
            }
        } );
    }

    initQueryData () {
        this.domain.queryData = {
            "partTypeChoice": [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ],
            "faiTypeChoice":  [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ]
        };
    }

    clearFaiQuery () {
        $log.info( "clearFaiQuery" );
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
        this.domain.queryData.partNumber = selectedRows[0].partNumber;
    }
    
    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.loadComponent().then(workOrderFindForm => {
            workOrderFindForm.showFindForm(false, false, 'parent');
        });
    }
    selectWorkOrderFind (selectedRow: WorkOrderFindFormEvent) {
        this.domain.queryData.workOrder = selectedRow.workOrder;
    }

    openOperationFind () {
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    selectOperationFind (selectRow: OperationFindFormEvent) {
        this.domain.queryData.operationCode = selectRow[0].operationCode;
    }

    openFactoryFind () {
        this.factoryFindForm.loadComponent().then(component => {
            component.showFindForm("IP")
        });
    }
    factoryFindFormGridClickOK (selectedRows: FactoryFindFormEvent) {
        this.domain.queryData.factoryCode = selectedRows[0].factoryCode;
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
        this.domain.queryData[this.loginField] = selectedRows[0].loginId;
    }
}