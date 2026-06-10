'use strict';
import * as lodash from 'lodash';
import { FaiInspectService } from './../faiInspect/faiInspect.service';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FaiCommonController } from '../faiCommon.controller';
import { FaiService } from '../fai.service';
import { FaiDomain } from '../fai.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { StandardTextFindFormComponent, StandardTextFindFormOkClickEvent } from 'src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { FaiDTO } from 'src/sm_client/app/common/dataservice/dto/faiDTO.model';
import { TipAttachmentBarSaveAttachmentGrpEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CleanUpEvents, StateTransitionInfo } from './../../baseComponent.controller';
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { DmWhereUsedRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model";
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GetTotalNcQtyForLinkedNCRequestDTO } from "src/sm_client/app/common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model";

@Component({
    selector: 'fai-inspect',
	templateUrl: './faiInspect.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        FactoryFindFormComponent,
        LoginIdFindFormComponent,
        StandardTextFindFormComponent,
        TipZoomMemoFormComponent
    ]
})
export class FaiInspectComponent extends FaiCommonController implements OnInit, OnDestroy, AfterViewInit {
    userCanEdit: boolean;
    userViewOnly: boolean;
    turnOffPartRev: boolean;
    turnOffComplete: boolean;
    opCodeRequired: boolean;
    noReview: boolean;
    faiScopeAttachSettings: TipAttachmentSettings;
    focusId: string;
    validData: boolean;
    savedDataWarningMsgs: string[][] = [];
    ynSelect: string;
    goingToStateWithoutSaving: string;
    zoomElement: TipQaUiElement;
    linkedNCExist: boolean;
    prevAttachGrp: number;

    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;

    standardTextFindForm = new LazyLoadedChildHelper<StandardTextFindFormComponent>();
    dmWhereUsedValueChanged: boolean;
    @ViewChild(StandardTextFindFormComponent) set standardTextFindFormInit(element: StandardTextFindFormComponent) {
        this.standardTextFindForm.componentSetter(element);
    }
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(e);
    }
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(e: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(e);
    }
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element)
    }
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;

    constructor(public faiInspectService: FaiInspectService, public domain: FaiDomain, public faiService: FaiService, public tipSharedService: TipSharedService, public notificationService: NotificationService, router: Router, public angularDataService: AngularDataService) {
        super('faiInspect', faiService, domain, tipSharedService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "FAI_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "FAI_NEW_RECORD", () => {
            this.newRecord();
        });

        this.subscribeToEventQueueService(this.domain, "FAI_SAVE_RECORD", () => {
            this.saveRecord();
        });

        if ( this.domain.isNewRecord ) {
            this.userCanEdit = this.domain.userCanEdit;
        } else {
            this.userCanEdit = this.domain.getUserCanEdit();
        }
        this.userViewOnly = !this.userCanEdit && this.userData.businessUnit != this.domain.currentRecord.businessUnit;

        this.turnOffPartRev = this.domain.ipSetup.ignorePartRev == 'T' ? true : false;
        this.turnOffComplete = this.domain.ipPwadmin.allowCheckFaiRecComplete != 'T' ? true : false;

        this.opCodeRequired = this.domain.opCodeRequired;
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;

        this.setSelections();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.activate();
    }

    activate () {
        if ( this.domain.isNewRecord ) {
            this.newRecord();
        } else {
            this.initAttachmentBars();
            this.changeSelectedRow();
        }
    }

    getFaiScope () {
        if ( this.domain.currentRecord.faiScopeMtsn && this.domain.currentRecord.faiScopeMtsn > 0 && !this.domain.currentRecord.faiScope ) {
            let params: MemoRequestDTO = {
                "moduleType"    : "IP",
                "rStatus"       : "A",
                "mtsn"          : this.domain.currentRecord.faiScopeMtsn,
                "businessUnit"  : this.domain.currentRecord.businessUnit
            };

            this.faiInspectService.getMemoText(params).subscribe( data => {
                if ( data.message ) {
                    if ( this.lang()[data.message] ) {
                        this.warningMessage = this.lang()[data.message];
                    } else {
                        this.warningMessage = data.message;
                    }
                    this.showWarningDialogOk(this.warningMessage);
                } else {
                    this.domain.currentRecord.faiScope = data.text;
                    this.domain.selectedRow.faiScope = data.text;
                }
            } );
        }
    }

    newRecord () {
        this.domain.setCurrentRecordToNew();
        this.domain.currentRecord.businessUnit = this.userData.businessUnit;
        this.setSelections();
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.initAttachmentBars();
        this.loadUiLayout();
        this.prevFaiScopeAttachGrp = 0;
    }

    initAttachmentBars () {
        this.faiScopeAttachSettings = {
            "isViewOnly":          !this.userCanEdit,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.faiScopeAttachSettings );
    }

    loadUiLayout () {
        if (!this.userCanEdit) {
            this.setScreenViewOnly();
        }
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView, this.eventView, this.mfgView, this.customerView, this.standardView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.assignViewDataSources( this.criticalView, this.eventView, this.mfgView, this.customerView, this.standardView );
        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.eventView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.mfgView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.customerView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [ this.criticalView, this.eventView, this.mfgView, this.customerView, this.standardView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "dateModified",
                "elementType":    "datetime",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":   this.domain.currentRecord,
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "whoModified",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "REVISED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":   this.domain.currentRecord,
                "bindValue":      "whoModified",
                "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":   this.domain.currentRecord,
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                "partNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":        this.domain.currentRecord,
                "bindValue":         "partNumber",
                "ngClickEvent":      this.openPartFind.bind(this),
                "ngChangeEvent":     this.partNumberChanged.bind(this),
                "ngBlurEvent":       this.partBlurred.bind(this),
                "helpdoc_key":       "PART_NUMBER"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.turnOffPartRev || this.domain.userViewOnly,
                "isRequired":        !this.turnOffPartRev && this.userCanEdit,
                "drawRedBorder":     false,
                "dataSource":        this.domain.currentRecord,
                "bindValue":         "partRevision",
                "maxlength":          20,
                "ngChangeEvent":     this.valChanged.bind(this),
                "helpdoc_key":       "PART_REVISION"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.isNewRecord || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "workOrder",
                "ngClickEvent":  this.openWorkOrderFind.bind(this),
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "WORK_ORDER"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        this.opCodeRequired,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "operationCode",
                "ngClickEvent":  this.openOperationFind.bind(this),
                "ngChangeEvent":    this.valChanged.bind(this),
                "maxlength":         15,
                "helpdoc_key":       "OPERATION_CODE"
            },
            {
                "id":                "factoryCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "FACTORY_CODE",
                "isVisible":         true,
                "isReadOnly":        true, 
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "factoryCode",
                "ngClickEvent":  this.openFactoryFind.bind(this),
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "FACTORY_CODE"
            },
            {
                "id":                "firstDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_FAI",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "firstDate",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "DATE_FIRST_ARTICLE"
            },
            {
                "id":                "partType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "PART_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "partType",
                "dropdownselection": "partTypeChoice",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "PART_TYPE"
            },
            {
                "id":             "reviewDate",
                "elementType":    "date",
                "displayLabelID": "DATE_REVIEW",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":   this.domain.currentRecord,
                "bindValue":      "reviewDate",
                "helpdoc_key":    "REVIEW_DATE"
            },
            {
                "id":             "reviewedBy",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "REVIEWED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":   this.domain.currentRecord,
                "bindValue":      "reviewedBy",
                "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":               "review",
                "elementType":      "button",
                "displayLabelID":   "REVIEW",
                "isVisible":        this.userCanEdit,
                "isDisabled":       this.noReview,
                "isRequired":       false,
                "drawRedBorder":    false,
                "ngClickEvent": this.doReview.bind(this),
                "helpdoc_key":      "REVIEW_BUTTON"
            },
            {
                "id":                "faiType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "FAI_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "faiType",
                "dropdownselection": "faiTypeChoice",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "FAI_TYPE"
            },
            {
                "id":                "reason",
                "maxlength":               30,
                "elementType":       "input",
                "displayLabelID":    "FAI_FULL_PARTIAL_REASON",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     true,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "reason",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "FAI_FULL_PARTIAL_REASON"
            },
            {
                "id":                "forceFiOnNextR",
                "elementType":       "uicheckbox",
                "displayLabelID":    "REACTIVATE_FAI",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "forceFiOnNextR",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "REACTIVATE_FIRST_RECEIPT_ART_INSP"
            },
            {
                "id":                "reasonForReactivation",
                "maxlength":               60,
                "elementType":       "input",
                "displayLabelID":    "REACTIVATE_REASON",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "reasonForReactivation",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "REASON_FOR_REACTIVATION"
            },
            {
                "id":                "faiComplete",
                "elementType":       "uicheckbox",
                "displayLabelID":    "FIRST_ARTICLE_INSPECTION_COMPLETE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.turnOffComplete || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "faiComplete",
                "ngChangeEvent":    this.completeChanged.bind(this),
                "helpdoc_key":       "FAI_COMPLETE"
            },
            {
                "id":                "completedBy",
                "elementType":       "mixedcasesearchableinput",
                "displayLabelID":    "COMPLETED_BY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "completedBy",
                "ngClickEvent":  this.openLoginFind.bind(this),
                "ngChangeEvent":    this.valChanged.bind(this),
                "maxlength":          8,
                "helpdoc_key":       "COMPLETED_BY"
            },
            {
                "id":                "dateCompleted",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "dateCompleted",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "DATE_COMPLETED"
            },
            {
                "id":                "hardCopy",
                "elementType":       "uicheckbox",
                "displayLabelID":    "HARD_COPY_PRINTOUT_ON_FILE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "hardCopy",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "HARD_COPY_ON_FILE"
            }
        ];

        this.eventView = [
            {
                "id":                "designChange",
                "elementType":       "uicheckbox",
                "displayLabelID":    "DESIGN_CHANGE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "designChange",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "DESIGN_CHANGE"
            },
            {
                "id":                "configEffectiveDate",
                "elementType":       "date",
                "displayLabelID":    "CONF_EFFECTIVE_DATE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "configEffectiveDate",
                "ngChangeEvent":    this.valChanged.bind(this)
            },
            {
                "id":                "productionLapse",
                "elementType":       "uicheckbox",
                "displayLabelID":    "PRODUCTION_LAPSE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "productionLapse",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "PRODUCTION_LAPSE"
            },
            {
                "id":                "naturalManMadeEvent",
                "elementType":       "uicheckbox",
                "displayLabelID":    "NATURAL_MAN_MADE_EVENT",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "naturalManMadeEvent",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "NATURAL_MAN_MADE_EVENT"
            },
            {
                "id":                "toolingMaterials",
                "elementType":       "uicheckbox",
                "displayLabelID":    "TOOLING_MATERIALS",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "toolingMaterials",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "TOOLING_MATERIALS"
            },
            {
                "id":                "faiOther",
                "elementType":       "input",
                "displayLabelID":    "OTHER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "faiOther",
                "maxlength":          255,
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "OTHER"
            }
        ];

        this.mfgView = [
            {
                "id":                "mfgSources",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_SOURCES",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "mfgSources",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "MANUFACTURING_SOURCES"
            },
            {
                "id":                "mfgProcesses",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_PROCESSES",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "mfgProcesses",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "MANUFACTURING_PROCESSES"
            },
            {
                "id":                "mfgInspMethods",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_INSPECTION_METHODS",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "mfgInspMethods",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "MANUFACTURING_INSPECTION_METHODS"
            },
            {
                "id":                "mfgLocation",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_LOCATION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "mfgLocation",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "MANUFACTURING_LOCATION"
            }
        ];

        this.customerView = [
            {
                "id":                "customerApprovalReq",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_APPROVAL_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "customerApprovalReq",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "CUSTOMER_APPROVAL_REQUIRED"
            },
            {
                "id":                "customerEngEval",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_ENGINEERING_EVALUATION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "customerEngEval",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "CUSTOMER_ENGINEERING_EVALUATION"
            },
            {
                "id":                "customerOversightReq",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_OVERSIGHT_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "customerOversightReq",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "CUSTOMER_OVERSIGHT_REQUIRED"
            }
        ];

        this.standardView = [
            {
                "id":                      "faiScope",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "SCOPE_FAI",
                "isVisible":               true,
                "isReadOnly":              this.userViewOnly || this.domain.userViewOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":           this.domain.currentRecord,
                "bindValue":               "faiScope",
                "zoomMemoEvent":            this.openZoomMemo.bind(this),
                "attachmentSettings":   this.faiScopeAttachSettings,
                "attachmentSaveEvent":  this.saveFaiScopeAttachments.bind(this),
                "ngChangeEvent":        this.valChanged.bind(this),
                "helpdoc_key":             "SCOPE_FAI"
            },
            {
                "id":               "stdRemark",
                "elementType":      "button",
                "displayLabelID":   "STANDARD_REMARKS",
                "isVisible":        this.userCanEdit,
                "isDisabled":       this.userViewOnly || this.domain.userViewOnly,
                "isRequired":       false,
                "drawRedBorder":    false,
                "ngClickEvent":     this.openStandardTextFind.bind(this)
            },
            {
                "id":                "faiOrgCode",
                "maxlength":               30,
                "elementType":       "input",
                "displayLabelID":    "FAI_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "faiOrgCode",
                "ngChangeEvent":    this.valChanged.bind(this)
            },
            {
                "id":                "poNumber",
                "maxlength":               20,
                "elementType":       "input",
                "displayLabelID":    "PO_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.domain.currentRecord,
                "bindValue":         "poNumber",
                "ngChangeEvent":    this.valChanged.bind(this),
                "helpdoc_key":       "PO_NUMBER"
            },
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "FAI_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":   this.domain.currentRecord,
                "bindValue":      "ipsn",
                "helpdoc_key":    "FAI_IDENTIFIER",
                "title":          "INSPECTION_SEQUENCE_NUMBER"
            },
            {
                "id":             "businessUnit",
                "elementType":    "input",
                "displayLabelID": "BUSINESS_UNIT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":   this.domain.currentRecord,
                "bindValue":      "businessUnit",
                "helpdoc_key":    "BUSINESS_UNIT"
            }
        ];
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo ?: StateTransitionInfo ): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                const goingToState = transitionInfo.goingToState;
                if ( transitionInfo ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.currentModified ) {
                        this.goingToStateWithoutSaving = goingToState;
                        this.warningMessage = this.lang().WARN_ON_NAVIGATION;      
                        
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then((response: string) => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.changeState();
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", goingToState );
                if ( !this.domain.isNewRecord ) {
                    //this.unlockAudit();
                }
                break;
            case "tip:download":
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = true;
                break;
        }
        return doLogout;
    }

    setSelections () {
        this.domain.currentRecord.partTypeChoice = [ { "id": 'D', "name": this.lang().DETAIL }, { "id": 'A', "name": this.lang().ASSEMBLY } ];
        this.domain.currentRecord.faiTypeChoice = [ { "id": 'P', "name": this.lang().PARTIAL }, { "id": 'F', "name": this.lang().FULL } ];
    }

    changeSelectedRow () {
        this.setCurrentRecordFromSelected();
        this.setSelections();
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.getFaiScope();
        this.domain.currentModified = false;
        this.domain.isNewRecord = false;
        this.dmWhereUsedValueChanged = false;
        this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
        this.prevAttachGrp = this.domain.currentRecord.faiScopeAttachGrp;
        this.loadUiLayout();
    }

    saveFaiScopeAttachments ( attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent ) {
        // TODO: Fix hlog usage - $log.info( "saveFaiScopeAttachments: ", attachmentGrp );
        this.faiScopeAttachSettings.attachmentGrp = attachmentGrp;
        this.domain.currentRecord.faiScopeAttachGrp = attachmentGrp;
        this.domain.currentRecord.isFaiAttachmentRevised = 'T';
        this.valChanged();
    }

    valChanged () {
        this.domain.setCurrentModified();
    }

    completeChanged () {
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.lookUpUIElementById.get('review').isDisabled = this.noReview;
        if ( !this.domain.currentRecord.completedBy && this.domain.currentRecord.faiComplete == 'T' ) {
            this.domain.currentRecord.completedBy = this.userData.loginId;
        }
        if (this.domain.currentRecord.faiComplete == 'F') {
            this.domain.currentRecord.completedBy = null;
            this.domain.currentRecord.dateCompleted = null;
            this.domain.currentRecord.reviewedBy = null;
            this.domain.currentRecord.reviewDate = null;
        }
        this.valChanged();
    }

    async saveRecord (): Promise<void> {
        // validate required fields
        if ( this.validateRecord() ) {
            this.linkedNCExist = false;
            if ( this.domain.currentRecord.faiComplete == 'T' && !isNullOrUndefined(this.domain.currentRecord.ipsn)) {
                await this.getLinkedNCCount().then(() => {});
            }

            if (this.linkedNCExist) {
                return;
            }

            // TODO: Fix hlog usage - $log.info( "saveRecord" );
            // save
            if ( this.domain.isNewRecord ) {
                let params: FaiDTO = {
                    ...this.domain.currentRecord,
                    "firstDate"           : dateToFrmtDateDetailed(this.domain.currentRecord.firstDate),
                    "dateModified"        : dateToFrmtDateDetailed(this.domain.currentRecord.dateModified),
                    "reviewDate"          : dateToFrmtDateDetailed(this.domain.currentRecord.reviewDate),
                    "dateCompleted"       : dateToFrmtDateDetailed(this.domain.currentRecord.dateCompleted),
                    "configEffectiveDate" : dateToFrmtDateDetailed(this.domain.currentRecord.configEffectiveDate),
                }

                this.faiInspectService.saveFirstReceipt(params).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        this.updateDmWhereUsedList();
                        this.domain.faiListData.push( data );
                        this.domain.faiListIdx = -1;
                        this.domain.selectedRow = data;
                        this.domain.currentRecord = {};
                        this.domain.isNewRecord = false;
                        this.domain.currentModified = false;
                        this.navigate(['/app/fai/failist']);
                    }
                } );
            } else {
                // existing record
                if ( this.domain.currentRecord.faiScope != this.domain.selectedRow.faiScope ) {
                    this.domain.currentRecord.isFaiScopeTextRevised = 'T';
                }
                let params: FaiDTO = {
                    ...this.domain.currentRecord,
                    "firstDate"           : dateToFrmtDateDetailed(this.domain.currentRecord.firstDate),
                    "dateModified"        : dateToFrmtDateDetailed(this.domain.currentRecord.dateModified),
                    "reviewDate"          : dateToFrmtDateDetailed(this.domain.currentRecord.reviewDate),
                    "dateCompleted"       : dateToFrmtDateDetailed(this.domain.currentRecord.dateCompleted),
                    "configEffectiveDate" : dateToFrmtDateDetailed(this.domain.currentRecord.configEffectiveDate)
                }

                this.faiInspectService.saveFirstReceipt(params).subscribe( data => {
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        this.updateDmWhereUsedList();
                        // copy to selectedRow
                        if ( data.ipFirstReceiptPk ) {
                            let idx = this.domain.faiListData.findIndex(( element ) => {
                                return element.ipFirstReceiptPk == data.ipFirstReceiptPk;
                            } );
                            if ( idx > -1 ) {
                                this.domain.faiListData[idx] = lodash.cloneDeep(data);
                            }
                        }

                        this.domain.gridResults[this.domain.faiListIdx] = lodash.cloneDeep(data);
                        this.domain.selectedRow = lodash.cloneDeep(data);
                        this.domain.currentRecord = data;
                        this.changeSelectedRow();
                    }
                } );
            }
        }
    }

    validateRecord () {
        // TODO: Fix hlog usage - $log.info( "validateRecord" );
        let res = true;

        if ( !this.domain.currentRecord.partNumber ) {
            this.warningMessage = this.lang().PARTNUM_REQUIRED;
            this.focusId = "partNumber";
            res = false;
            this.showWarningDialogOk(this.warningMessage);
        } else if ( this.domain.ipSetup.ignorePartRev != 'T' && !this.domain.currentRecord.partRevision ) {
            this.warningMessage = this.lang().PARTREV_REQUIRED;
            this.focusId = "partRevision";
            res = false;
            this.showWarningDialogOk(this.warningMessage);
        } else if ( !this.domain.currentRecord.faiType ) {
            this.warningMessage = this.lang().FAITYPE_REQUIRED;
            this.focusId = "faiType";
            res = false;
            this.showWarningDialogOk(this.warningMessage);
        } else if ( !this.domain.currentRecord.partType ) {
            this.warningMessage = this.lang().PARTTYPE_REQUIRED;
            this.focusId = "partType";
            res = false;
            this.showWarningDialogOk(this.warningMessage);
        } else if ( this.opCodeRequired && !this.domain.currentRecord.operationCode ) {
            this.warningMessage = this.lang().WARNING_ENTER_VALID_OPERATION_CODE;
            this.focusId = "operationCode";
            res = false;            
            this.showWarningDialogOk(this.warningMessage);
        } else if ( !this.domain.currentRecord.reason ) {
            this.warningMessage = this.lang().PLEASE_ENTER_A_REASON_FOR_FULL_PARTIAL_FAI_BEFORE_CONTINUING;
            this.focusId = "reason";
            res = false;
            this.showWarningDialogOk(this.warningMessage);
        } else if ( this.domain.currentRecord.forceFiOnNextR == 'T' && !this.domain.currentRecord.reasonForReactivation ) {
            this.warningMessage = this.lang().ENTER_REASON_FOR_REACTIVATION;
            this.focusId = "reasonForReactivation";
            res = false;
            this.showWarningDialogOk(this.warningMessage);
        }

        return res;
    }

    getLinkedNCCount (): Promise<void> {
        let params: GetTotalNcQtyForLinkedNCRequestDTO = {
            "modLinkFrom":  "IP",
            "modLinkSN":    this.domain.currentRecord.ipsn,
            "businessUnit": this.domain.currentRecord.businessUnit
        };
        return firstValueFrom(this.faiInspectService.getLinkedNCCount( params )).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if( data.linkedNcCount > 0 ){
                    this.warningMessage =this.lang().FAI_NC_ASSOCIATION;
                    this.focusId = "faiComplete";
                    this.linkedNCExist = true;
                    this.showWarningDialogOk(this.warningMessage);
                }
            }
        } );
    }

    showWarningDialogOk(message: string) {
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.warningClickOk();
            return;
        })
    }

    warningClickOk () {
        setTimeout(() => {
            this.doFocus();
        }, 0);
    }

    handleValidationErrors ( message: string ) {
        let errors;
        let isJson = true;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            if ( this.lang()[message] ) {
                this.warningMessage = this.lang()[message];
            } else {
                this.warningMessage = message;
            }
            this.showWarningDialogOk(this.warningMessage);
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.domain.currentRecord.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    this.lookUpUIElementById.get(key).drawRedBorder = true;

                    ekey = errors[key][1];
                    str = this.lang()[ekey];
                    dkey = this.lookUpUIElementById.get(key).displayLabelID;
                    errorMsg += ( str.replace( "%1%", this.lang()[dkey] ) + '\n' );
                    if ( this.focusId == "" ) {
                        this.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                this.showWarningDialogOk(this.warningMessage);
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.savedDataWarningMsgs.length > 0 ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.savedDataWarningMsgs.length ) {
            let key = this.savedDataWarningMsgs[0][0];
            let ekey = this.savedDataWarningMsgs[0][1];
            let dkey = this.lookUpUIElementById.get(key).displayLabelID;

            this.focusId = key;
            let createWarningMessage = this.lang()[ekey];
            this.warningMessage = createWarningMessage.replace( "%1%", this.lang()[dkey] );
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else {
                    this.clickWarningNo();
                }
            })
            return false;
        } else {
            this.saveRecord();
            return true;
        }
    }

    clickWarningYes () {
        switch ( this.ynSelect ) {
            case "clearReview":
                this.clearReview();
                break;
            case "setReview":
                // Set validation on review functionality
                if (this.domain.currentRecord.completedBy == this.userData.loginId) {
                    this.warningMessage = this.lang().AS9102_REVISION_C_SAME_REVIEWER_WARNING_MESSAGE;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warningClickOk();
                    })
                } else {
                    this.setReview();
                }
                break;
            default: {
                let index = this.savedDataWarningMsgs.findIndex(( element ) => {
                    return element[0] == this.focusId;
                } );

                if ( index > -1 ) {
                    this.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.currentRecord.userAcceptedWarnings.push( this.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
        this.ynSelect = "";
    }

    clickWarningNo () {
        switch ( this.ynSelect ) {
            case "clearReview":
                //Do nothing on No click
                break;
            case "setReview":
                //Do nothing on No click
                break;
            default:
                this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            $( '#' + this.focusId ).trigger('focus');
            this.focusId = "";
        }
    }

    changeState () {
        this.domain.currentModified = false;
        if ( this.goingToStateWithoutSaving ) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.navigate([this.goingToStateWithoutSaving]);
            });
        }
    }

    doReview () {
        // TODO: Fix hlog usage - $log.info( "doReview" );
        if ( this.domain.currentRecord.reviewedBy ) {
            this.warningMessage = this.lang().FAI_UNREVIEW_QUESTION;
            this.ynSelect = "clearReview";
        } else {
            this.warningMessage = this.lang().FAI_REVIEW_QUESTION;
            this.ynSelect = "setReview";
        }
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickWarningYes();
            } else {
                this.clickWarningNo();
            }
        })
    }

    clearReview () {
        this.domain.currentRecord.reviewedBy = null;
        this.domain.currentRecord.reviewDate = null;
        this.valChanged();
    }

    setReview () {
        this.domain.currentRecord.reviewedBy = this.userData.loginId;
        this.faiInspectService.getCurrentDBTime().subscribe( result => {
            this.domain.currentRecord.reviewDate = new Date( result.currentDate );
            this.valChanged();
        } );
    }

    openStandardRemarks () {
        // TODO: Fix hlog usage - $log.info( "openStandardRemarks" );
    }

    partBlurred () {
        if (!this.userViewOnly && !this.turnOffPartRev && !this.domain.userViewOnly) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   this.domain.currentRecord.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.faiInspectService.getItemMaster(params).subscribe(data => {
                if (!data.message && data.itemMaster) {
                    this.domain.currentRecord.partRevision = data.itemMaster.partRevision;
                }
            });
        }
    }
    openPartFind () {
        this.partNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }
    partNumberFindFormGridClickOK (selectedRows: PartNumberFindFormEvent) {
        if ( this.domain.currentRecord.partNumber != selectedRows[0].partNumber ) {
            this.partNumberChanged();
        }
        this.domain.currentRecord.partNumber = selectedRows[0].partNumber;
        if (!this.userViewOnly && !this.turnOffPartRev && !this.domain.userViewOnly) {
            this.domain.currentRecord.partRevision = selectedRows[0].partRevision;
        }
    }

    openWorkOrderFind () {
        this.workOrderFindForm.loadComponent().then(component => {
            component.showFindForm(false, false, 'parent');
        });
    }
    selectWorkOrderFind (selectRow: WorkOrderFindFormEvent) {
        if ( this.domain.currentRecord.workOrder != selectRow.workOrder ) {
            this.valChanged();
        }
        this.domain.currentRecord.workOrder = selectRow.workOrder;
    }

    openOperationFind () {
        this.operationFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }
    selectOperationFind (selectRow: OperationFindFormEvent) {
        if ( this.domain.currentRecord.operationCode != selectRow[0].operationCode ) {
            this.valChanged();
        }
        this.domain.currentRecord.operationCode = selectRow[0].operationCode;
    }

    openFactoryFind () {
        this.factoryFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }
    factoryFindFormGridClickOK (selectedRows: FactoryFindFormEvent) {
        if ( this.domain.currentRecord.factoryCode != selectedRows[0].factoryCode ) {
            this.valChanged();
        }
        this.domain.currentRecord.factoryCode = selectedRows[0].factoryCode;
    }

    openLoginFind () {
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }
    loginIdFindFormGridClickOK (selectedRows: LoginIdFindFormEvent) {
        if ( this.domain.currentRecord.completedBy != selectedRows[0].loginId ) {
            this.valChanged();
        }
        this.domain.currentRecord.completedBy = selectedRows[0].loginId;
    }

    openStandardTextFind () {
        let busUnit;
        if ( this.domain.isNewRecord ) {
            busUnit = this.userData.businessUnit;
        } else {
            busUnit = this.domain.currentRecord.businessUnit;
        }
        let copyToAttachmentDTO = {
            "moduleType":    this.faiScopeAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.faiScopeAttachSettings.businessUnit,
            "attachmentGrp": this.faiScopeAttachSettings.attachmentGrp
        };
        this.standardTextFindForm.loadComponent().then(component => {
            component.showFindForm(false, copyToAttachmentDTO, "appliesToIpFaiScope")
        });
    }

    standardTextFindFormGridClickOK(standardText: StandardTextFindFormOkClickEvent): void {
        if ( this.domain.currentRecord.faiScope ) {
            this.domain.currentRecord.faiScope = this.domain.currentRecord.faiScope + "\n" + standardText.memoText;
        } else {
            this.domain.currentRecord.faiScope = standardText.memoText;
        }
        if (standardText.attachmentGrpUpdated) {
            this.saveFaiScopeAttachments(standardText.attachmentGrp);
        }
        this.valChanged();
    }

    openZoomMemo (e, element) {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    updateDmWhereUsedList(): void {
        let faiScopeAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "faiScope");

        if(this.dmWhereUsedValueChanged && faiScopeAttach) {
            const currentSettings = faiScopeAttach.settings();
            let req: DmWhereUsedRequestDTO = {
                dmWhereUsedDTOList: [{
                    prevAttachGrp: this.prevAttachGrp,
                    attachmentGrp: this.domain.currentRecord.faiScopeAttachGrp,
                    moduleType:    currentSettings.moduleType,
                    businessUnit:  currentSettings.businessUnit,
                    paramTypeCode: null,
                    partAssetNum: this.domain.currentRecord.partNumber,
                    critTaskSerial: null,
                    attachBarName: "Scope of First Article Inspection",
                    seqSuppNum: this.domain.currentRecord.ipsn? this.domain.currentRecord.ipsn.toString(): null,
                    whereUsedModule: "IP"
                }]
            }
            this.faiInspectService.updateDmWhereUsedList(req).subscribe(data => {
                if(data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
            this.dmWhereUsedValueChanged = false;
        }

        if(faiScopeAttach) {
            const settings = faiScopeAttach.settings();
            this.faiScopeAttachSettings = {
                ...settings,
                prevAttachGrp: this.prevAttachGrp,
                attachmentGrp: this.domain.currentRecord.faiScopeAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.currentRecord.partNumber, null, "Scope of First Article Inspection", this.domain.currentRecord.ipsn)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.faiScopeAttachSettings],
                faiScopeAttach.attachmentService,
                faiScopeAttach.lang()
            );
        }
    }

    partNumberChanged(): void {
        this.dmWhereUsedValueChanged = true;
        this.valChanged();
    }
}// Missing CommonModule export
