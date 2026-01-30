'use strict';

// MIGRATION: Replacing UI-Router with NavigationService
// import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MdManufacturingPlanComponent } from "../mdManufacturingPlan.component";
import { MdManufacturingPlanDomain } from "../mdManufacturingPlan.domain";
import { MdManufacturingPlanFormViewService } from "./mdManufacturingPlanFormView.service";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import BaseComponentController from "../../../baseComponent.controller";
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild, signal, viewChild, effect } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { hideModal, showModal } from "../../../../utils/htmlComponentUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import * as lodash from 'lodash';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { map } from "rxjs/operators";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { MdManufacturingPlanCommonController } from "../mdManufacturingPlanCommon.controller";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

@Component({
	selector: 'md-manufacturing-plan-form-view',
    templateUrl: './mdManufacturingPlanFormView.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        PartNumberFindFormComponent
    ]
})
export class MdManufacturingPlanFormViewComponent extends MdManufacturingPlanCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: MdManufacturingPlanDomain;
    mdManufacturingPlanFormViewService: MdManufacturingPlanFormViewService;
    private cdr: ChangeDetectorRef;
    userData: any;
    partNumberMRUValues: any;
    manufacturingPlanListGridData: any[];
    mdManufacturingPlanAuditTrailListGridContainer: string;
    mdManufacturingPlanAuditTrailListGenericName: string;
    mdManufacturingPlanAuditTrailListGridData: any[];
    summaryChangeGridContainer: string;
    summaryChangeGridGenericName: string;
    queryButton: boolean;
    hasSavedAttachmentBars: boolean;
    loading = signal<boolean>(false);
    changeCommentsAttachmentSettings: any;
    planCommentsAttachmentSettings: any;
    sfHeaderAttachmentSettings: any;
    sfHeaderEnableState = signal<boolean>(false);
    demoModel1: string;
    demoModel2: string;
    demoModel3: string;
    mdManufacturingPlanComponent: MdManufacturingPlanComponent;
    selectedPlanningApprovalType = signal<string>('');
    mdManufacturingPlanAuditTrailListGridConfig: any;
    summaryChangeGridHelper: GridHelper;
    mdManufactruingAuditTrailHelper: GridHelper;
    summaryChangeGrid = viewChild.required<GridComponent>('summaryChangeGrid');
    mdManufactruingAuditGrid = viewChild.required<GridComponent>('mdManufactruingAuditGrid');
    gridListConfig: TipGridConfig<unknown>;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownComponentRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    checkBoxVal: any;
    changeEventLevel: any;
    checkBoxTitle: string;
    partNumberFindForm = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    sfHeaderEditor = viewChild<DxHtmlEditorComponent>('sfHeaderContainer');
    changeCommentsEditor = viewChild<DxHtmlEditorComponent>('changeCommentsContainer');
    planCommentsEditor = viewChild<DxHtmlEditorComponent>('planCommentsContainer');
    checkBoxTemplate = viewChild<ElementRef>('checkBoxTemplate');
    sfHeaderAttachmentComponent = viewChild<TipAttachmentBarComponent>('sfHeaderText');
    changeCommentsAttachmentComponent = viewChild<TipAttachmentBarComponent>('changeComments');
    planCommentsAttachmentComponent = viewChild<TipAttachmentBarComponent>('planComments');

    constructor(mdManufacturingPlanFormViewService : MdManufacturingPlanFormViewService, angularDataService : AngularDataService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufacturingPlanComponent: MdManufacturingPlanComponent, public notificationService: NotificationService, protected router: Router, cdr: ChangeDetectorRef) {
        super("mdManufacturingPlanFormView", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, router);
        this.cdr = cdr;

        // Setup effect for lazy-loaded info drilldown component
        effect(() => {
            const component = this.infoDrillDownComponentRef();
            if (component) {
                this.infoDrillDownComponent.componentSetter(component);
            }
        });

        this.angularDataService = angularDataService;
        this.domain = mdManufacturingPlanDomain;
        this.mdManufacturingPlanFormViewService = mdManufacturingPlanFormViewService;
       
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.currentSelectedRecord.dateModified = dateToFrmtDateDetailedWithoutAmPm(this.domain.currentSelectedRecord.dateModified, true);
       
        this.manufacturingPlanListGridData = [];
        this.mdManufacturingPlanComponent = mdManufacturingPlanComponent;
        this.summaryChangeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_SUMMARY_CHANGE_GRID_CONTAINER;
        this.summaryChangeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_SUMMARY_CHANGE_GRID_GENERIC_NAME;

        this.mdManufacturingPlanAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_MANUFACTURING_PLAN_AUDIT_TRAIL_CONTAINER;
        this.mdManufacturingPlanAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_MANUFACTURING_PLAN_AUDIT_TRAIL_GENERIC_NAME;
        this.mdManufacturingPlanAuditTrailListGridData = [];
        this.queryButton = false;
        this.hasSavedAttachmentBars = false;

        // loading signal already initialized to false
        this.loadSummeryChanges();

        this.subscribeToEventQueueService(this.domain, 'SAVE_MANUFACTURING_PLAN_RECORD_CHANGES', () => {
            this.domain.currentSelectedRecord.dateModified = dateToFrmtDateDetailedWithoutAmPm(this.domain.currentSelectedRecord.dateModified, true);
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_MANUFACTURING_PLAN_RECORD_CHANGES', () => {
            this.domain.currentSelectedRecord.dateModified = dateToFrmtDateDetailedWithoutAmPm(this.domain.currentSelectedRecord.dateModified, true);
            this.initCommentsAndAttachmentBar();
            this.loadSummeryChanges();
            this.getSfHeaderEnableState();
        });
       
        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.domain.currentSelectedRecord.dateModified = dateToFrmtDateDetailedWithoutAmPm(this.domain.currentSelectedRecord.dateModified, true);
            this.initCommentsAndAttachmentBar();
            this.loadSummeryChanges();
            this.getSfHeaderEnableState();
            if (this.domain?.currentSelectedRecord?.planNumber) {
                this.lockStatusCheck(this.domain.currentSelectedRecord.planNumber, this.notificationService, this.domain);
            }
        });

        this.subscribeToEventQueueService(this.domain, 'GET_MANUFACTURING_PLAN_AUDITS', () => {
            this.openAuditTrailModal();
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.isScreenReadOnly.set(this.mdManufacturingPlanComponent.checkScreenReadOnly() || this.domain.getDisableUpdatedPlanStatus());
    }

    ngAfterViewInit(): void {
        this.getLatestManufacturingPlan();
        this.summaryChangeGridHelper = new GridHelper(this.angularDataService, this.summaryChangeGridContainer, this.summaryChangeGridGenericName, this.summaryChangeGrid().getGridInstance());
        this.gridListConfig = this.getListGridConfigs(this);
        this.mdManufactruingAuditTrailHelper = new GridHelper(this.angularDataService, this.mdManufacturingPlanAuditTrailListGridContainer, this.mdManufacturingPlanAuditTrailListGenericName, this.mdManufactruingAuditGrid().getGridInstance());
        this.mdManufacturingPlanAuditTrailListGridConfig = this.listAuditTrailGetGridConfig(this);
        this.setSfHeaderEditorConfig();
        this.setChangeCommentsEditorConfig();
        this.setPlanCommentsEditorConfig();
        this.initCommentsAndAttachmentBar();
        this.getSfHeaderEnableState();

        if (this.domain?.currentSelectedRecord?.planNumber > 0) {
            this.lockStatusCheck(this.domain.currentSelectedRecord.planNumber, this.notificationService, this.domain);
        }
    }

    loadSummeryChanges() {
        if ( !this.objectIsEmpty(this.domain.currentSelectedRecord) && !!this.domain.currentSelectedRecord.businessUnit) {
            let params = {
                "planNumber":   this.domain.currentSelectedRecord.planNumber,
                "planRevision": this.domain.currentSelectedRecord.planRevision,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.mdManufacturingPlanFormViewService.getSummaryChangesForPlan(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.summeryChanges) {
                        let tempSummaryChanges = data.summeryChanges.map(item => {
                            if (item.changed === 'F') {
                                item.businessUnit = "";
                            }
                            return item;
                        });
                        this.domain.summeryChanges = tempSummaryChanges;
                    }
                    if (data.dateModified) {
                        this.domain.currentSelectedRecord.dateModified =  dateToFrmtDateDetailedWithoutAmPm(data.dateModified, true);
                    }
                    this.domain.currentSelectedRecord.whoModified = data.revisedBy;
                    this.domain.currentSelectedRecord.auditRevision = data.auditRevision;
                }
            });
        }
    }

    initCommentsAndAttachmentBar() {
        this.loadManufacturingPlanComments('#changeComments');
        this.initializeChangeCommentsAttachmentBar();
        this.loadManufacturingPlanComments('#planComments');
        this.initializePlanCommentsAttachmentBar();
        this.loadManufacturingPlanComments('#sfHeaderText');
        this.initializeSfHeaderAttachmentBar();
        this.domain.allAttachmentBarComponents = [
            this.changeCommentsAttachmentComponent(),
            this.planCommentsAttachmentComponent(),
            this.sfHeaderAttachmentComponent()
        ];
    }

    initializeChangeCommentsAttachmentBar() {
        this.changeCommentsAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED',
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.changeCommentsAttachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.changeCommentsAttachmentSettings);
    }

    initializePlanCommentsAttachmentBar() {
        this.planCommentsAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED',
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.planCommentsAttachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.planCommentsAttachmentSettings);
    }

    initializeSfHeaderAttachmentBar() {
        this.sfHeaderAttachmentSettings = {
            "isViewOnly":                      this.domain.isScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED' || !this.sfHeaderEnableState(),
            "moduleType":                      "G",
            "canInsertAttachment":             true,
            "maxAttachmentSize":               0,
            "allowProprietary":                false,
            "canShowProprietary":              false,
            "businessUnit":                    "",
            "attachmentGrp":                   this.domain.currentSelectedRecord.shopFloorHeaderAttachGrp,
            "viewingDoc":                      false,
            "maxNumberOfAttachments":          1,
            "allowedFileTypes":                [ "png", "gif", "jpg", "jpeg", "bmp", "wmf" ],
            "insertFileOnly":                  true,
            "enableDisableRemoveAttachOption": true,
            "invalidFileMessage":              this.getVariMessage("ONLY_IMAGE_FILES_WITH_A_FILE_EXTENSION_OF_PNG_GIF_JPG_JPEG_BMP_WMF_ARE_ALLOWED_TO_BE_ATTACHED"),
            "validateAttachmentDimension":     true,
            "maxWidthSizeOfAttachment":        50,
            "maxHeightSizeOfAttachment":       300,
            "invalidWidthAndHeightMessage":    this.getMessageForInvalidWidthAndHeight(50, 300)
        };
        this.setupAttachBars(this.sfHeaderAttachmentSettings);
    }

    saveChangeCommentsAttachment(attachmentGrp) {
        this.recordChanged();
        this.domain.currentSelectedRecord.changeCommentsAttachmentGrp = attachmentGrp;
    }

    savePlanCommentsAttachment(attachmentGrp) {
        this.recordChanged();
        this.domain.currentSelectedRecord.planCommentsAttachmentGrp = attachmentGrp;
    }

    saveSfHeaderAttachment(attachmentGrp) {
        this.recordChanged();
        this.domain.currentSelectedRecord.shopFloorHeaderAttachGrp = attachmentGrp;
    }

    updatememoText(commentsId) {
        if (commentsId == '#changeComments' && !this.loading() && this.demoModel1 != this.domain.currentSelectedRecord.changeCommentsMemoText) {
            this.domain.changeCommentsTextEdited.set(true);
            this.domain.currentSelectedRecord.changeCommentsMemoText = this.demoModel1;
            this.recordChanged();
        } else if (commentsId == '#planComments' && !this.loading() && this.demoModel2 != this.domain.currentSelectedRecord.planCommentsMemoText) {
            this.domain.planCommentsTextEdited.set(true);
            this.domain.currentSelectedRecord.planCommentsMemoText = this.demoModel2;
            this.recordChanged();
        } else if (commentsId == '#sfHeaderText' && !this.loading() && this.demoModel3 != this.domain.currentSelectedRecord.sfHeaderMemoText) {
            this.domain.sfHeaderTextEdited.set(true);
            this.domain.currentSelectedRecord.sfHeaderMemoText = this.demoModel3;
            this.recordChanged();
        }
    }

    loadManufacturingPlanComments(commentsId) {
        //$(commentsId).attr('contenteditable', !(this.domain.isScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'));
        if (this.isTextAreaFieldNotEdited(commentsId)) {
            let ManufacturingPlanCommentsRequestDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.getMtsnBasedOnTextArea(commentsId),
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (ManufacturingPlanCommentsRequestDto.mtsn != null && ManufacturingPlanCommentsRequestDto.mtsn != 0) {
                this.mdManufacturingPlanFormViewService.getMemoText(ManufacturingPlanCommentsRequestDto).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading.set(true);
                        if (commentsId == '#changeComments') {
                            this.domain.changeCommentsTextEdited.set(false);
                            this.domain.currentSelectedRecord.changeCommentsMemoText = data.memoHtml;
                            this.demoModel1 = data.memoHtml;
                        } else if (commentsId == "#sfHeaderText") {
                            this.domain.sfHeaderTextEdited.set(false);
                            this.domain.currentSelectedRecord.sfHeaderMemoText = data.memoHtml;
                            this.demoModel3 = data.memoHtml;
                        } else {
                            this.domain.planCommentsTextEdited.set(false);
                            this.domain.currentSelectedRecord.planCommentsMemoText = data.memoHtml;
                            this.demoModel2 = data.memoHtml;
                        }
                        this.cdr.markForCheck(); // Trigger change detection for OnPush
                        $(commentsId).html(data.memoHtml);
                        setTimeout(() => {
                            this.loading.set(false);
                        }, 300);
                    }
                });
            } else {
                if (commentsId == '#changeComments') {
                    this.domain.changeCommentsTextEdited.set(false);
                    this.domain.currentSelectedRecord.changeCommentsMemoText = '';
                    this.demoModel1 = "";
                } else if (commentsId == "#sfHeaderText") {
                    this.domain.sfHeaderTextEdited.set(false);
                    this.domain.currentSelectedRecord.sfHeaderMemoText = '';
                    this.demoModel3 = "";
                } else {
                    this.domain.planCommentsTextEdited.set(false);
                    this.domain.currentSelectedRecord.planCommentsMemoText = '';
                    this.demoModel2 = "";
                }
                this.cdr.markForCheck(); // Trigger change detection for OnPush
                $(commentsId).html('');
            }
        }
    }

    loadData() {
        if (this.domain.manufacturingPlanList) {
            this.manufacturingPlanListGridData = this.domain.manufacturingPlanList;
        }
    }

    // updateGridRow() {
    //     let dataGrid = getGridInstance(this.gridListContainer);
    //     dataGrid.selectRows(this.domain.selectedManufacturingPlan, false);
    // }

    getListGridConfigs(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.summaryChangeGridContainer); //Load default config from Grid Component
        //When user reload the page then lang is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 200;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 250;
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
        };

        gridConfig.stateStoring = this.summaryChangeGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.summaryChangeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> =  [
            {
                "alignment": 'center',
                "dataField": 'changeEvent',
                "caption":   lang["CHANGE_EVENT"],
                "cellTemplate" : "checkBoxViewTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "caption":   lang["APPROVAL_STATUS"]
            }
        ];
        return columns;
    }

    partNumberFindFormGridClickOK(selectedRows) {
        hideModal("#partNumberQuery");
        if (selectedRows != null && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.partNumber = selectedRows[0].partNumber;
            this.loadPartNumberDetails();
        }
    }

    insertPartNumber() {
        this.partNumberFindForm()?.showFindForm();
    }

    handleMessageOnSaveMfgPlan(data) {
        let message = data.message;
        const messageToDiv = new Map();
        messageToDiv.set('ENTER_VALID_PART_NUMBER', 'partNumber');
        messageToDiv.set('ENTER_ROUTING_REVISION', 'routingRevision');  // TFS-2506384: Changed from ENTER_MRP_REVISION and mrpRouteRev
        messageToDiv.set('DUPLICATE_MANUFACTURING_PLAN', 'mfgRouteNumber');
        messageToDiv.set('PLEASE_ENTER_A_NUMERIC_VALUE_IN_THE_ROUTING_NUMBER_FIELD_BEFORE_CONTINUING', 'mfgRouteNumber');
        if (messageToDiv.has(message)) {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    $('#' + messageToDiv.get(message)).trigger('focus');
                });
        } else if (message == 'MANUFACTURING_PLAN_REQUIRED') {
            if (!this.domain.currentSelectedRecord.planningApprovalType) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.selectedPlanningApprovalType.set("");
                        showModal("#planningApprovalTypeModal");
                    }
                });
            } else {
                this.tipSharedService.messageDialogBoxService.show('MANUFACTURING_PLAN_REQUIRED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.selectedPlanningApprovalType.set(this.domain.currentSelectedRecord.planningApprovalType);
                        this.saveData(true);
                    }
                });
            }
        } else {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveData(setManufacturingPlanRequired?) {
        this.getStringValueFromBool();
        let params = {
            "manufacturingPlan":            this.domain.currentSelectedRecord,
            "businessUnit":                 this.domain.currentSelectedRecord.businessUnit,
            "changeCommentsText":           this.domain.currentSelectedRecord.changeCommentsMemoText,
            "changeCommentsUpdated":        this.domain.changeCommentsTextEdited(),
            "planCommentsText":             this.domain.currentSelectedRecord.planCommentsMemoText,
            "planCommentsUpdated":          this.domain.planCommentsTextEdited(),
            "setManufacturingPlanRequired": setManufacturingPlanRequired,
            "planningApprovalType":         setManufacturingPlanRequired ? this.selectedPlanningApprovalType() : this.domain.currentSelectedRecord.planningApprovalType,
            "shopFloorHeaderText":          this.domain.currentSelectedRecord.sfHeaderMemoText,
            "shopFloorHeaderTextUpdated":   this.domain.sfHeaderTextEdited()

        };
        this.mdManufacturingPlanFormViewService.saveUpdateManufacturingPlan(params).subscribe(data => {
            if (data.message) {
                this.handleMessageOnSaveMfgPlan(data);
            } else if (data.manufacturingPlan) {
                if (this.domain.newRecord()) {
                    this.lockStatusCheck(data.manufacturingPlan.planNumber, this.notificationService, this.domain);
                } else {
                    this.unlockRecord(data.manufacturingPlan.planNumber, this.domain);
                }
                this.domain.latestManufacturingPlan = lodash.cloneDeep(data.manufacturingPlan);
                this.domain.setDisableUpdatedPlanStatus(false);
                if (isNullOrEmpty(this.domain.currentSelectedRecord.gManufacturingPlanPk)) {
                    this.angularDataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
                }
                data.manufacturingPlan.priorPlanOnHoldValue = data.manufacturingPlan.priorPlanOnHold === 'T' ? true : false;
                this.domain.currentSelectedRecord = data.manufacturingPlan;
                let index = this.domain.manufacturingPlanListGridData.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                if (index != -1) {
                    this.domain.manufacturingPlanListGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.manufacturingPlanListGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                if (index != -1) {
                    this.domain.manufacturingPlanListGridDataResult[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.manufacturingPlanListGridDataResult.push(this.domain.currentSelectedRecord);
                }
                index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                this.domain.currentRecordIndex.set(index);
                this.mdManufacturingPlanComponent.setRecord();
                this.getSfHeaderEnableState();
                this.domain.clearFlags();
                this.updateDmWhereUsedList();
            }
        });
    }
    
    planningApprovalTypeSelected() {
        if (this.selectedPlanningApprovalType()) {
            this.domain.currentSelectedRecord.planningApprovalType = this.selectedPlanningApprovalType();
            this.saveData(true);
        }
    }

    cleanup(eventType, transitionInfo?) {
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                if (this.domain.recordEdited() &&  transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                if (transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.currentSelectedRecord?.planNumber) {
                    this.unsubscribeRecord(this.domain.currentSelectedRecord.planNumber, this.notificationService, this.domain);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                if (transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.currentSelectedRecord?.planNumber) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                    }
                    this.unsubscribeRecord(this.domain.currentSelectedRecord.planNumber, this.notificationService, this.domain);
                }
                break;
        }
        return true;
    }
    
    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDownComponent
            .loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.domain.currentSelectedRecord.businessUnit
                });
            });
    }

    loadPartNumberDetails() {
        if (this.domain.currentSelectedRecord.partNumber) {
            let params = {
                "partNumber":   this.domain.currentSelectedRecord.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getItemMaster(params).pipe(map(response => response.body)).subscribe(data => {
                if (data.itemMaster) {
                    this.partInfoFromItemMaster(data.itemMaster);
                }
            });
        }
    }

    partInfoFromItemMaster(rec) {
        this.domain.currentSelectedRecord.partDesc = rec.partDesc;
        this.domain.currentSelectedRecord.partRevision = rec.partRevision;
        this.domain.currentSelectedRecord.partPlanner = rec.partPlanner;
        this.domain.currentSelectedRecord.partGroup = rec.partGroup;
        this.domain.currentSelectedRecord.prodGroup = rec.prodGroup;
        this.domain.currentSelectedRecord.modelNumber = rec.modelNumber;
        this.domain.currentSelectedRecord.commRefNum = rec.commRefNum;
        this.domain.currentSelectedRecord.msdsNumber = rec.msdsNumber;
        this.domain.currentSelectedRecord.planningApprovalType = rec.planningApprovalType;
    }

    openAuditTrailModal() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.mdManufacturingPlanFormViewService.getManufacturingPlanAudits(params)
            .subscribe(response => {
                if (response.message) {
                    this.warningMessage = response.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {});
                } else {
                    this.mdManufacturingPlanAuditTrailListGridData = response.manufacturingPlanAudits ? response.manufacturingPlanAudits : [];
                    let dataGrid = this.mdManufactruingAuditGrid().getGridInstance();
                    dataGrid.repaint();

                    this.mdManufacturingPlanAuditTrailListGridConfig = this.listAuditTrailGetGridConfig(this);
                    showModal("#mdManufacturingPlanAuditTrailListModal");
                }
            });
    }

    listAuditTrailGetGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.mdManufacturingPlanAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.mdManufacturingPlanFormViewService.getAuditTrailListGridColumns(this.lang());
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = this.mdManufactruingAuditTrailHelper.initGridStateStoring();
        gridConfig.toolbar = this.mdManufactruingAuditTrailHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    isTextAreaFieldNotEdited(commentsId) {
        switch (commentsId) {
            case "#changeComments":
                return this.domain.currentSelectedRecord && !this.domain.changeCommentsTextEdited();
            case "#planComments":
                return this.domain.currentSelectedRecord && !this.domain.planCommentsTextEdited();
            case "#sfHeaderText":
                return this.domain.currentSelectedRecord && !this.domain.sfHeaderTextEdited();
            default:
                return false;
        }
    }

    getMtsnBasedOnTextArea(commentsId) {
        switch (commentsId) {
            case "#changeComments":
                return this.domain.currentSelectedRecord.changeCommentsMtsn;
            case "#planComments":
                return this.domain.currentSelectedRecord.planCommentsMtsn;
            case "#sfHeaderText":
                return this.domain.currentSelectedRecord.shopFloorHeaderMtsn;
            default:
                return 0;
        }
    }

    getSfHeaderEnableState() {
        this.sfHeaderEnableState.set(lodash.get(this, 'domain.currentSelectedRecord.shopFloorHeaderEnable', null) === 'T' ? true : false);
        this.enableDisableAttachSetting(this.sfHeaderAttachmentSettings);
    }

    getStringValueFromBool() {
        this.domain.currentSelectedRecord.priorPlanOnHold = this.domain.currentSelectedRecord.priorPlanOnHoldValue === true ? 'T' : 'F';
        this.domain.currentSelectedRecord.shopFloorHeaderEnable = this.sfHeaderEnableState() === true ? 'T' : 'F';
    }

    toggleShopFloorHeaderEnable() {
        this.sfHeaderEnableState.set(!this.sfHeaderEnableState());
        this.enableDisableAttachSetting(this.sfHeaderAttachmentSettings);
        this.recordChanged();
    }

    enableDisableAttachSetting(attachmentSettings) {
        attachmentSettings.isViewOnly = this.domain.isScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED' || !this.sfHeaderEnableState();
    }

    getMessageForInvalidWidthAndHeight(width, height) {
        let warningMessage = this.getVariMessage("THE_ATTACHED_FILE_SIZE_EXCEEDS_THE_MAXIMUM_PIXELS");
        warningMessage = warningMessage.replace("%1%", width).replace("%2%", height);
        return warningMessage;
    }

    setSfHeaderEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            if (quillInstane) {
                quillInstane.on('text-change', function (delta, oldDelta, source) {
                    if (source == 'user') {
                        self.updatememoText('#sfHeaderText');
                    }
                });
                removeFontOnPasteFromHtml(quillInstane);
            }
        };
        setHtmlConfigToComponent(this.sfHeaderEditor(), editorConfig);
    }

    setChangeCommentsEditorConfig(){
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updatememoText('#changeComments');
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.changeCommentsEditor(), editorConfig);
    }

    setPlanCommentsEditorConfig(){
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updatememoText('#planComments');
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.planCommentsEditor(), editorConfig);
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [this.changeCommentsAttachmentComponent(), this.planCommentsAttachmentComponent()];

        const changeSettings = this.changeCommentsAttachmentComponent()?.settings();
        this.changeCommentsAttachmentSettings = {
            ...changeSettings,
            prevAttachGrp: changeSettings?.attachmentGrp,
            planNumber: this.domain.currentSelectedRecord.planNumber,
            planRevision: this.domain.currentSelectedRecord.planRevision,
            attachmentGrp: this.domain.currentSelectedRecord.changeCommentsAttachmentGrp
        };

        const planSettings = this.planCommentsAttachmentComponent()?.settings();
        this.planCommentsAttachmentSettings = {
            ...planSettings,
            prevAttachGrp: planSettings?.attachmentGrp,
            planNumber: this.domain.currentSelectedRecord.planNumber,
            planRevision: this.domain.currentSelectedRecord.planRevision,
            attachmentGrp: this.domain.currentSelectedRecord.planCommentsAttachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.changeCommentsAttachmentSettings, this.planCommentsAttachmentSettings],
            this.changeCommentsAttachmentComponent()?.attachmentService,
            this.changeCommentsAttachmentComponent()?.lang()
        );
    }

    setScreenViewOnly(): void {
        this.domain.isScreenReadOnly.set(true);
        this.enableDisableAttachSetting(this.sfHeaderAttachmentSettings);
        this.enableDisableAttachSetting(this.changeCommentsAttachmentSettings);
        this.enableDisableAttachSetting(this.planCommentsAttachmentSettings);
    }

     // TFS-2506384: Handle Part Revision change - auto-populate Routing Revision for DELTEK during initial insert
    onPartRevisionChange() {
        // For DELTEK interface during initial insert: Auto-populate Routing Revision from Part Revision
        if (this.doesBuHaveDeltekInterfaceProfile() && this.domain.newRecord() && this.domain.currentSelectedRecord.partRevision) {
            this.domain.currentSelectedRecord.routingRevision = this.domain.currentSelectedRecord.partRevision;
        }
        this.recordChanged();
    }
}

