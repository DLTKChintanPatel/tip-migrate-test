import { AfterViewInit, Component, ChangeDetectorRef, DestroyRef, inject, Input, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GenericApprovalService } from "./genericApproval.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import { hideModal, makeModalResizableAndDraggable, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import * as lodash from 'lodash';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { CreateUpdatePlanApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/createUpdatePlanApprovalRequestDTO.model";
import { SavePlanApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/savePlanApprovalCommentsRequestDTO.model";
import $ from 'jquery';
import { MfgPlanApplyRoutingStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model";
import { GPlanApprListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gPlanApprListRequestDTO.model";
import { UpdateReadyForApprovalStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateReadyForApprovalStatusRequestDTO.model";
import { CancelPlanApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/cancelPlanApprovalRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "../findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SfePwadmin } from "src/sm_client/app/common/dataservice/domain/sfePwadmin.model";
import { GPlanAppr } from "src/sm_client/app/common/dataservice/domain/gPlanAppr.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { WorkOrderApprovalValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderApprovalValidationRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MODULE_NAME } from "../enums-angular";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";

@Component({
    selector: 'generic-approval',
    templateUrl: './genericApproval.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        ReassigneeFindFormComponent
    ]
})
export class GenericApprovalComponent extends BaseComponentController implements OnInit, AfterViewInit, OnDestroy {
    private destroyRef = inject(DestroyRef);

    @Input() planItem: string;
    @Input() planNumber: number;
    @Input() planRevision: number ;
    @Input() businessUnit: string;
    @Input() itemValue: string;
    @Input() parentObject: any;
    @Input() specInstSn: number;
    @Input() revision: string;
    @Input() planApprovalStatus: string;
    @Input() planApprovalType: string;
    @Input() viewOnly: boolean;
    @Input() fromMdWorkOrder: string;
    @Input() parentVm: any;
    @Input() moduleName: any;

    gaApprovalsgridCanEdit: boolean;
    screenName: string;
    gaApprovalsGridContainer: string;
    gaApprovalsGridGenericName: string;
    sfeSetup: SfePwadmin = {};
    commentsAttachSettings: TipAttachmentSettings;
    updatecommentsAttachSettings: TipAttachmentSettings;
    memoText: string;
    memoTextModal: string;
    gaApprovalsGridConfig: TipGridConfig<GPlanAppr>; 
    dateCompleted: string;
    whoCompleted: string;
    gaApprovalsGridData: GPlanAppr[] = [];
    private loadGridRequestId: number = 0;
    gaRowData: GPlanAppr = {};
    selectedRowData: GPlanAppr = {};
    shouldValidateOperationSteps: boolean;
    planningApprovalType: any;
    stateName: string;
    nextStatus: string;
    validationFinish: boolean;
    checkLoginId: boolean;
    ApprUserName: string;
    ApprPassword: string;
    addApprovalGrp: boolean;
    gaApprovalsGridHelper: GridHelper;
    attachGrp: number;
    previousMemoAttachement: number;

    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(element);
    }

    @ViewChild(GridComponent) gaApprovalsGridComponent: GridComponent;
    @ViewChild("updateAttachment") updatecommentsAttachComponent: TipAttachmentBarComponent;
    @ViewChild("commentsAttachment") commentsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("approvalEditor") approvalEditor : DxHtmlEditorComponent;
    @ViewChild("approvalCommentsEditor") approvalCommentsEditor : DxHtmlEditorComponent;

    constructor(private gaApprovalsService: GenericApprovalService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super("gaApprovals", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();        

        this.subscribeToEventQueueService(this.parentVm.domain, 'APPROVAL_PARENT_RECORD_CHANGED', () => {
            this.activate();
        });
        

    }
    ngAfterViewInit(): void {
       this.gaApprovalsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gaApprovalsGridContainer, this.gaApprovalsGridGenericName, this.gaApprovalsGridComponent.getGridInstance());
       this.gaApprovalsGridConfig = this.getApprovalsGridConfig(this.lang());
       this.getEditorConfigForIns();
       this.getEditorConfigForComments();
       this.activate();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.gaApprovalsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GENERIC_APPROVALS_GRID_CONTAINER;
        this.gaApprovalsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GENERIC_APPROVALS_GRID_GENERIC_NAME;
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.gaApprovalsgridCanEdit = false;
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.screenName = this.stateName?.includes("workinstruction") ? "workInstruction" : null;
 
        this.getSfeSetup();
    }

    getSfeSetup(): void {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
         this.gaApprovalsService.getSFEPwAdmin(params)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(data => {
                this.sfeSetup = data.sfePwAdmin;
            });
    }

    activate (): void {
        let ids = [
            '#changeApprovalModel',
            '#approvalCommentsModel'
        ];
        for (let id of ids) {
            makeModalResizableAndDraggable(id);
            ($ as any)(id).on('shown.bs.modal',  () => {
                ($ as any)(document).off('focusin.modal');
            });
        }

        super.activate();
        this.setAttachmentBars();

        if (this.businessUnit != null && this.planNumber != null && this.planRevision != null) {
            if (!this.planApprovalType && (this.planItem == 'OPERATION CODE' || this.planItem == "INSTRUCTIONS" || this.planItem == "WORK ORDER") ) {
                let params: MfgPlanApplyRoutingStepsRequestDTO = {
                    "planNumber":   this.planNumber,
                    "planRevision": this.planRevision,
                    "businessUnit": this.userData.businessUnit
                };
                this.gaApprovalsService.getMfgPlanByNumberAndRevision(params).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (data.gManufacturingPlan) {
                        this.planApprovalType = data.gManufacturingPlan.planningApprovalType;
                    }
                });
            }
            
            this.memoText = "";
            this.loadGAApprovalsGrid();
            this.loadCommentMemoText();
        } else {
            this.gaApprovalsGridConfig = this.getApprovalsGridConfig(this.lang());
            this.gaApprovalsGridData = [];
            this.memoText = null;
            this.commentsAttachSettings.attachmentGrp = 0;
        }

        this.dateCompleted = null;
        this.whoCompleted = null;

        if (this.parentObject && this.parentObject.planApprovalStatus && this.parentObject.planApprovalStatus != "NEW") {
            if (this.planItem == 'ROUTING' || this.planItem == 'OPERATION CODE' || this.planItem == 'INSTRUCTIONS') {
                this.setDateCompletedAndCompletedBy(this.parentObject);
            } else {
                if (this.parentObject.dateModifiedRouting && !this.fromMdWorkOrder) {
                    this.dateCompleted = dateToFrmtDateDetailedWithoutAmPm(this.parentObject.dateModifiedRouting);
                }
                if (this.parentObject.whoModifiedRouting && !this.fromMdWorkOrder) {
                    this.whoCompleted = this.parentObject.whoModifiedRouting;
                }
            }
        }
    }

    setAttachmentBars() {
        if (this.businessUnit != null && this.planNumber != null && this.planRevision != null) {
            this.commentsAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       this.parentObject.attachGrpAppr ? this.parentObject.attachGrpAppr : 0,
                "viewingDoc":          false
            };
    
            this.updatecommentsAttachSettings = {
                "isViewOnly":          false,
                "moduleType":          this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
                "canInsertAttachment": true,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       this.parentObject.attachGrpAppr ? this.parentObject.attachGrpAppr : 0,
                "viewingDoc":          false
            };
            this.attachGrp = this.parentObject.attachGrpAppr;
        
        } else {
            this.commentsAttachSettings = {
                "isViewOnly":          this.viewOnly,
                "moduleType":          'G',
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            };
    
            this.updatecommentsAttachSettings = {
                "isViewOnly":          false,
                "moduleType":          'G',
                "canInsertAttachment": true,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            }
            this.attachGrp = 0;
        }
        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.updatecommentsAttachSettings);
    }

    isViewOnly(): boolean {
        return this.viewOnly || objectIsEmpty(this.parentObject) || this.planApprovalStatus == "APPROVED";
    }

    hasUnsavedChanges(): boolean {
        if (this.screenName === "workInstruction" && this.parentVm?.domain) {
            // For Module 5 (Approval), only check if record is locked by another user
            // Same user should be able to use approval buttons even with unsaved changes
            if (this.parentVm.domain.wiLockState.lockedByOther === true) {
                return true;
            }
        }
        return false;
    }

    loadGAApprovalsGrid (): void {
        let param: GPlanApprListRequestDTO = {
            "planItem":     this.planItem,
            "planNumber":   this.planNumber,
            "planRevision": this.planRevision,
            "itemValue":    this.itemValue,
            "specInstSn":   this.specInstSn,
            "businessUnit": this.businessUnit
        };
        const requestId = ++this.loadGridRequestId;
       this.gaApprovalsService.getGAApprovalsData( param )
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if (requestId !== this.loadGridRequestId) {
                    return;
                }
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else {
                    this.gaApprovalsGridData = data.gplanApprList  ? data.gplanApprList : [];
                    // this.gaApprovalsGridData = this.gaApprovalsGridData.sort((a, b) => a.asmntOrder - b.asmntOrder);
                    this.gaApprovalsGridData = this.gaApprovalsGridData.sort((a: any, b: any) => (a.revision == b.revision) ? (a.asmntOrder - b.asmntOrder) : (b.revision - a.revision));
                    //When user reload the page then lang is null that's why we are passing empty object to prevent exception
                    this.gaApprovalsGridConfig = this.getApprovalsGridConfig(this.lang());
                    let dataGrid = this.gaApprovalsGridComponent.getGridInstance();
                    if (dataGrid) {
                        dataGrid.deselectAll();
                    }
                    this.cdr.markForCheck();
                }
            } );
    }

    getApprovalsGridConfig ( lang ): TipGridConfig<any> {
        if (!this.planItem) {
            return;
        }
        let gridConfig = GridComponent.getGridDefaultConfig(this.gaApprovalsGridContainer); //Load default config from Grid Component
        let showAssignOrder = this.screenName == "workInstruction" ? true : false;
        gridConfig.columns = this.gaApprovalsService.getApprovalsGridColumns(lang, this.planItem, showAssignOrder);
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 300;
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 8
        };
     
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = this.gaApprovalsGridComponent.getGridInstance();
            if ( dataGrid ) {
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    if (this.gaApprovalsGridData && this.gaApprovalsGridData.length > 0) {
                        this.gaRowData = this.gaApprovalsGridData.filter(row => row.transactedBy == null)[0];
                        if (this.gaRowData) {
                            e.component.selectRows([this.gaRowData], false);
                            this.selectedRowData = this.gaRowData;
                        }
                    }
                }
            }
        };
        gridConfig.rowDragging = {
            allowReordering: (this.sfeSetup.alwAddRequirement == "T") && (!this.isViewOnly()),
            onReorder: this.handleReorder.bind(this),
            showDragIcons: false
        };
        gridConfig.onRowPrepared = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }
            // e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key ); // to do
      
        };

        gridConfig.stateStoring = this.gaApprovalsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gaApprovalsGridHelper.getToolBarConfig(gridConfig.columns);
    
        return gridConfig;
    }

    readyForApproval(): void {
        if (this.shouldValidateOperationSteps && !this.validateOperationStepsList(this.parentVm.domain.workInstructions()?.opListGridData ?? [])) {
            return;
        }
        if (!this.planApprovalType) {
            let warningMessage = this.lang().PLEASE_ENTER_PLAN_APPROVAL_TYPE_BEFORE_CONTINUING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            if (this.hasPlanRevisionOrApprovalStatusChanged()) {
                return;
            }

            // For Work Instructions, lock is handled asynchronously
            if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO && this.parentVm.lockWorkInstruction) {
                this.parentVm.lockWorkInstruction(this.parentObject.workOrder).then(() => {
                    this.executeReadyForApproval();
                });
            } else {
                this.lockGenericRecord();
                this.executeReadyForApproval();
            }
        }
    }

    private executeReadyForApproval(): void {
        let params: UpdateReadyForApprovalStatusRequestDTO = {
            "specInstSn":            this.specInstSn,
            "planItem":              this.planItem,
            "planNumber":            this.planNumber,
            "planRevision":          this.planRevision,
            "businessUnit":          this.businessUnit,
            "itemValue":             this.itemValue,
            "gPlanningApprovalType": this.planApprovalType,
            "screenName":            this.screenName
        };
        this.dateCompleted = null;
        this.whoCompleted = null;
        this.gaApprovalsService.readyForApproval(params).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
            this.unlockGenericRecord();
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                // Send notification after successful approval for Work Instructions
                if (this.screenName === "workInstruction" && this.parentVm) {
                    this.parentVm.sendNotificationWithValue(0, this.parentVm.domain.workInstructions().selectedWo?.workOrder, this.parentVm.domain.wiLockModuleCode);
                }
                this.reload(data);
            }
        });
    }

    lockGenericRecord () {
        if (this.parentVm?.domain?.recordLockModuleCode == MODULE_NAME.SN) {
            this.lockRecord(this.specInstSn, this.parentVm.domain);
        } else if (this.parentVm?.domain?.recordLockModuleCode == MODULE_NAME.OP) {
            this.lockRecord(this.parentObject.goperationPk, this.parentVm.domain);
        } else if (this.parentVm?.mfgRoutingDomain?.recordLockModuleCode == MODULE_NAME.RO) {
            this.lockRecord(this.parentObject.grouteCodePk, this.parentVm.mfgRoutingDomain);
        } else if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO) {
            // Work Instructions use a different locking system with lockWorkInstruction
            if (this.parentVm.lockWorkInstruction) {
                this.parentVm.lockWorkInstruction(this.parentObject.workOrder);
            }
        }
    }

    hasPlanRevisionOrApprovalStatusChanged (): boolean {
        if (this.planItem == 'ROUTING' || this.planItem == 'OPERATION CODE' || this.planItem == 'INSTRUCTIONS') {
            let status: boolean = this.parentVm.hasPlanRevisionOrApprovalStatusChanged();
            if (status) {
                this.viewOnly = true;
                return true;
            }
        }
        return false;
    }

    unlockGenericRecord () {
        if (this.parentVm?.domain?.recordLockModuleCode == MODULE_NAME.SN) {
            this.unlockRecord(this.specInstSn, this.parentVm.domain);
        } else if (this.parentVm?.domain?.recordLockModuleCode == MODULE_NAME.OP) {
            this.unlockRecord(this.parentObject.goperationPk, this.parentVm.domain);
        } else if (this.parentVm?.mfgRoutingDomain?.recordLockModuleCode == MODULE_NAME.RO) {
            this.unlockRecord(this.parentObject.grouteCodePk, this.parentVm.mfgRoutingDomain);
        } else if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO) {
            // Work Instructions use unlockAndResetState instead of unlockRecord
            if (this.parentVm.unlockAndResetState) {
                this.parentVm.unlockAndResetState(this.parentObject.workOrder);
            }
        }
    }

    cancelApproval(): void {
        let message = this.getVariMessage('DO_YOU_WISH_TO_CANCEL_APPROVAL');
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (this.hasPlanRevisionOrApprovalStatusChanged()) {
                    return;
                }

                // For Work Instructions, lock is handled asynchronously
                if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO && this.parentVm.lockWorkInstruction) {
                    this.parentVm.lockWorkInstruction(this.parentObject.workOrder).then(() => {
                        this.executeCancelApproval();
                    });
                } else {
                    this.lockGenericRecord();
                    this.executeCancelApproval();
                }
            }
        });
    }

    private executeCancelApproval(): void {
        let params: CancelPlanApprovalRequestDTO = {
            "planItem":                  this.planItem,
            "itemValue":                 this.itemValue,
            "specInstSn":                this.specInstSn,
            "planNumber":                this.planNumber,
            "businessUnit":              this.businessUnit,
            "planRevision":              this.planRevision,
            "gPlanningApprovalType":     this.planningApprovalType,
            "revisionForCancelApproval": this.stateName.includes("workinstruction") ? this.revision : null,
        };
        this.gaApprovalsService.cancelApproval(params).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.planItem == 'WORK ORDER') {
                    let params1: WorkOrderRequestDTO = {
                        "workOrder":    this.itemValue,
                        "businessUnit": this.businessUnit
                    };
                    this.gaApprovalsService.getWorkOrder(params1).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data1 => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            // Send notification after successful cancel approval for Work Instructions
                            if (this.screenName === "workInstruction" && this.parentVm) {
                                this.parentVm.sendNotificationWithValue(0, this.parentVm.domain.workInstructions().selectedWo?.workOrder, this.parentVm.domain.wiLockModuleCode);
                            }
                            this.reload(data1.workOrder);
                        }
                    });
                }
            }
            this.unlockGenericRecord();
        });
    }

    reload (data: any): void {
        if (this.screenName !== 'workInstruction') {
            this.loadGAApprovalsGrid();
        }
        this.notifyParentToUpdateData(data);
        if (data.gWorkOrderResponse) {
            if (data.gWorkOrderResponse.dateModifiedRouting && !this.fromMdWorkOrder) {
                this.dateCompleted = dateToFrmtDateDetailedWithoutAmPm(data.gWorkOrderResponse.dateModifiedRouting);
            }
            if (data.gWorkOrderResponse.whoModifiedRouting && !this.fromMdWorkOrder) {
                this.whoCompleted = data.gWorkOrderResponse.whoModifiedRouting;
            }
        }
    }

    notifyParentToUpdateData(data: any): void {
        if (this.parentVm.refreshWorkOrder) {
            this.parentVm.refreshWorkOrder(data.gWorkOrderResponse, data.updatedChildWorkOrders);
        }
        if (this.parentVm.refreshParentData) {
            this.parentVm.refreshParentData();
        }
        if (this.parentVm.refreshSpecInstData && data.snSpecInstructionsResponse) {
            this.parentVm.refreshSpecInstData(data.snSpecInstructionsResponse);
        }
    }

    addRequirement (): void {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            return;
        }
        this.addApprovalGrp = true;

        // For Work Instructions, lock is handled asynchronously
        if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO && this.parentVm.lockWorkInstruction) {
            this.parentVm.lockWorkInstruction(this.parentObject.workOrder).then(() => {
                this.reassigneeFindForm.loadComponent().then(element => {
                    element.showPersonApprovalFindForm();
                });
            });
        } else {
            this.lockGenericRecord();
            this.reassigneeFindForm.loadComponent().then(element => {
                element.showPersonApprovalFindForm();
            });
        }
    }

    createCAApprovalGroup(newWhoResp: string): void {
        let newApproval = {
            "planItem":     this.planItem,
            "itemValue":    this.itemValue,
            "specInstSn":   this.specInstSn ? this.specInstSn : 0,
            "planNumber":   this.planNumber,
            "planRevision": this.planRevision,
            "businessUnit": this.businessUnit,
            "revision":     "" + this.revision,
            "approvedBy":   newWhoResp,
        };
        let params: CreateUpdatePlanApprovalRequestDTO = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "businessUnit":       this.businessUnit,
            "planApprovalStatus": "NULL",
            "approvalList":       [ newApproval ],
            "screenName":         this.screenName
        };
       
        this.gaApprovalsService.createUpdatePlanApprovals(params).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
            let message = data.message;
            if (message) {
                this.showWarningMessage(message);
            } else {
                // Send notification after successful add requirement for Work Instructions
                if (this.screenName === "workInstruction" && this.parentVm) {
                    this.parentVm.sendNotificationWithValue(0, this.parentVm.domain.workInstructions().selectedWo?.workOrder, this.parentVm.domain.wiLockModuleCode);
                }
                this.loadGAApprovalsGrid();
            }
            this.unlockGenericRecord();
        });
    }

    // initDragging ( $gridElement: any): void {
    //     $gridElement.find( '.myRow' ).draggable( {
    //         "cursor": "move",
    //         "helper": 'clone',
    //         "start":   ( event, ui ) => {
    //             var $originalRow = $( this ),
    //                 $clonedRow = ui.helper;
    //             var $originalRowCells = $originalRow.children(),
    //                 $clonedRowCells = $clonedRow.children();
    //             for ( var i = 0; i < $originalRowCells.length; i++ ) {
    //                 $( $clonedRowCells.get( i ) ).width( $( $originalRowCells.get( i ) ).width() );
    //             }
    //             $clonedRow
    //                 .width( $originalRow.width() )
    //                 .addClass( 'drag-helper' );
    //         }
    //     } );
    //     $gridElement.find( '.myRow' ).droppable( {
    //         "drop":  ( event, ui ) => {
    //             let draggingRowKey = ui.draggable.data( "keyValue" );
    //             let targetRowKey = $( event.target ).data( "keyValue" );
    //             let draggingIndex = null;
    //             let targetIndex = null;
    //             draggingIndex = this.gaApprovalsGridData.indexOf( draggingRowKey );
    //             targetIndex = this.gaApprovalsGridData.indexOf( targetRowKey );
    //             let draggingSequence = null;
    //             let targetSequence = null;
    //             draggingSequence = draggingRowKey.asmntOrder;
    //             targetSequence = targetRowKey.asmntOrder;
    //             var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
    //             var moveTo = lodash.cloneDeep( this.gaApprovalsGridData[targetIndex] );
    //             for ( var dataIndex = 0; dataIndex < this.gaApprovalsGridData.length; dataIndex++ ) {
    //                 if ( ( this.gaApprovalsGridData[dataIndex].asmntOrder > Math.min( targetSequence, draggingSequence ) ) && ( this.gaApprovalsGridData[dataIndex].asmntOrder < Math.max( targetSequence, draggingSequence ) ) ) {
    //                     this.gaApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
    //                 }
    //             }
    //             this.gaApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
    //             this.gaApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
    //             this.gaApprovalsGridData = this.gaApprovalsGridData.sort((a, b) => a.asmntOrder - b.asmntOrder);
    //             $gridElement.dxDataGrid( "instance" ).refresh();
    //             $gridElement.dxDataGrid( "instance" ).repaint();
    //             this.sortApprovals();
    //         }
    //     } );
    // }

    handleReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.gaApprovalsGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.gaApprovalsGridData.indexOf(e.itemData);
        const draggingRowKey = this.gaApprovalsGridData[draggingIndex];
        const targetRowKey = this.gaApprovalsGridData[targetIndex];
        let draggingSequence = draggingRowKey.asmntOrder;
        let targetSequence = targetRowKey.asmntOrder;
        let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep( targetRowKey );
        this.gaApprovalsGridData.forEach(row => {
            if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                row.asmntOrder += draggingDirection;
            }
        });
        this.gaApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
        this.gaApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
        this.gaApprovalsGridData.splice(draggingIndex, 1);
        this.gaApprovalsGridData.splice(targetIndex, 0, draggingRowKey);
        this.gaApprovalsGridComponent.getGridInstance().refresh();
        this.gaApprovalsGridComponent.getGridInstance().repaint();
        this.sortApprovals();
        
    }

    showWarningMessage(message: string): void {
         this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showWarningMessageAndUnlock(message: string): void {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
			this.unlockGenericRecord();
		});
   }

    validateApproval(status: string): void {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            return;
        }

        // For Work Instructions, lock is handled asynchronously
        if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO && this.parentVm.lockWorkInstruction) {
            this.parentVm.lockWorkInstruction(this.parentObject.workOrder).then(() => {
                this.executeValidateApproval(status);
            });
        } else {
            this.lockGenericRecord();
            this.executeValidateApproval(status);
        }
    }

    private executeValidateApproval(status: string): void {
        let params: ValidateApprovedGrpRequestDTO = {
            "loginid":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.approvedBy,
            "moduleName":         this.moduleName
        };
        this.gaApprovalsService.validateApprovedGrp(params)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessageAndUnlock(data.message);
                } else {
                    if (data.isValid == true) {
                        this.markApprovalAs(status);
                    } else {
                        if ( this.userData.samlUser != true || (this.userData.samlUser == true && this.userData.setupObj.suppressSsoApproval != 'T')) {
                            this.nextStatus = status;
                            showModal("#changeApprovalModel");
                        } else {
                            let message = this.lang().FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                            this.showWarningMessageAndUnlock(message);
                        }
                    }
                }
            });
    }

    markApprovalAs(status: string): void {
        if ( !this.validationFinish && this.planItem === "WORK ORDER" && this.parentObject.planApprovalStatus === "WAITING") {
            let params: WorkOrderApprovalValidationRequestDTO = {
                "project":      this.parentObject.project,
                "businessUnit": this.userData.businessUnit
            };
            this.gaApprovalsService.getWoApprovalValidationResult(params)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe(data => {
                    if (data.message) {
                        if (data.message === "NO_VALIDATION_REQUIRED") {
                            this.validationFinish = true;
                            this.markApprovalAs(status);
                        } else {
                            this.nextStatus = status;
                            let message = this.getVariMessage(data.message);
                            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                                .then(res => {
                                    if (res === this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        // show change approval modal
                                        showModal("#changeApprovalModel");
                                        this.checkLoginId = true;
                                    }
                                });
                        }
                    } else {
                        this.validationFinish = true;
                        this.markApprovalAs(status);
                    }
                });
            return;
        }
        let message = "";
        if (status == "ACC") {
            message = this.getVariMessage("MARK_LINE_AS_APPROVED");
        } else if (status == "REJ") {
            message = this.getVariMessage("MARK_LINE_AS_REJECT");
        } else if (status == "N/A") {
            message = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
        }
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            return;
        }

        // For Work Instructions, lock is handled asynchronously (only if not already locked from validateApproval)
        if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO &&
            this.parentVm.lockWorkInstruction &&
            !this.parentVm.domain.wiLockState.lockedWorkOrder) {
            this.parentVm.lockWorkInstruction(this.parentObject.workOrder).then(() => {
                this.executeMarkApprovalAsConfirmation(status, message);
            });
        } else if (!this.parentVm?.domain?.wiLockState?.lockedWorkOrder) {
            this.lockGenericRecord();
            this.executeMarkApprovalAsConfirmation(status, message);
        } else {
            // Lock already acquired from validateApproval
            this.executeMarkApprovalAsConfirmation(status, message);
        }

        this.validationFinish = false;
    }

    private executeMarkApprovalAsConfirmation(status: string, message: string): void {
        message = message.replace("%1%", this.selectedRowData.approvedBy);
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.continueMarkApprovalAs(status);
                } else {
                    this.unlockGenericRecord();
                }
            });
    }

    continueMarkApprovalAs(status: string): void {
        let params: CreateUpdatePlanApprovalRequestDTO = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "planApprovalStatus": status,
            "businessUnit":       this.businessUnit,
            "approvalList":       [ this.selectedRowData ],
            "workOrder":          this.planItem === "WORK ORDER" ? this.parentObject.workOrder : null,
            "screenName":         this.screenName
        };
        this.gaApprovalsService.createUpdatePlanApprovals(params)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    let approved = false;
                    if (data.approvalList && data.approvalList.length) {
                        data.approvalList.forEach(approval => {
                            if ( approval.planItem == this.planItem &&
                                approval.itemValue == this.itemValue &&
                                approval.planApprovalStatus == "APPROVED" ) {
                                approved = true;
                            }
                        });
                        if (approved) {
                            this.notifyParentToUpdateData(data);
                        }
                    }
                    // Send notification after successful mark approval for Work Instructions
                    if (this.screenName === "workInstruction" && this.parentVm) {
                        this.parentVm.sendNotificationWithValue(0, this.parentVm.domain.workInstructions().selectedWo?.workOrder, this.parentVm.domain.wiLockModuleCode);
                    }
                    this.loadGAApprovalsGrid();
                }
                this.unlockGenericRecord();
            });
    }

    changeAppr (): void {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            this.showWarningMessage("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING");
        } else if (this.checkLoginId) {
            this.checkLoginId = false;
            hideModal("#changeApprovalModel");
            let params: WorkOrderApprovalValidationRequestDTO = {
                "project":      this.parentObject.project,
                "loginId":      this.ApprUserName,
                "businessUnit": this.userData.businessUnit
            };
            this.gaApprovalsService.getWoApprovalValidationResult(params)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe(data => {
                    if (data.message) {
                        if (data.message === "NO_VALIDATION_REQUIRED") {
                            this.unlockGenericRecord();
                            this.changeAppr();
                        } else {
                            let message = this.getVariMessage(data.message);
                            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                                .then(res => {
                                    if (res === this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        // show change approval modal
                                        this.checkLoginId = true;
                                        showModal("#changeApprovalModel");
                                    }
                                });
                        }
                    } else {
                        this.unlockGenericRecord();
                        this.changeAppr();
                    }
                });
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.approvedBy,
                "userChanged":        true,
            };
            hideModal('#changeApprovalModel');
            this.gaApprovalsService.validateApprovedGrp( params )
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if (data.message) {
                        this.showWarningMessageAndUnlock(data.message);
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            this.validationFinish = true;
                            this.markApprovalAs(this.nextStatus);
                            this.apprModelClear();
                        } else {
                            this.apprModelClear();
                            showModal("#changeApprovalModel");
                        }
                    }
                } );
        }
    }

    apprModelClear (): void {
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    loadCommentMemoText (): void {
        let params: MemoRequestDTO = {
            "moduleType":   this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
            "rStatus":      "A",
            "mtsn":         this.parentObject.approvalMtsn ? this.parentObject.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.gaApprovalsService.getMemoText( params )
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe( res => {
                if (res.message) {
                    this.showWarningMessage(res.message);
                } else {
                    this.memoText = res.text;
                    this.memoTextModal = this.memoText;
                }
            } );
    }

    addMemoText (): void {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            return;
        }

        // For Work Instructions, lock is handled asynchronously
        if (this.parentVm?.domain?.wiLockModuleCode == MODULE_NAME.WO && this.parentVm.lockWorkInstruction) {
            this.parentVm.lockWorkInstruction(this.parentObject.workOrder).then(() => {
                showModal( '#approvalCommentsModel');
                this.previousMemoAttachement = this.parentObject.attachGrpAppr;
            });
        } else {
            this.lockGenericRecord();
            showModal( '#approvalCommentsModel');
            this.previousMemoAttachement = this.parentObject.attachGrpAppr;
        }
    }

    saveComments (): void {
        this.parentObject.attachGrpAppr = this.attachGrp;
        TipAttachmentBarComponent.saveAttachmentBars([ this.updatecommentsAttachComponent ]).then(() => {
            let params: SavePlanApprovalCommentsRequestDTO = {
                "approvalDescription": this.memoTextModal,
                "planItem":            this.planItem,
                "gOperation":          this.planItem == "OPERATION CODE" ? this.parentObject : null,
                "snSpecInstructions":  this.planItem == "INSTRUCTIONS" ? this.parentObject : null,
                "gRouteCode":          this.planItem == "ROUTING" ? this.parentObject : null,
                "gManufacturingPlan":  this.planItem == "PLAN HEADER" ? this.parentObject : null,
                "gWorkOrder":          this.planItem == "WORK ORDER" ? this.parentObject : null,
                "businessUnit":        this.userData.businessUnit
            };

            this.gaApprovalsService.updateApprovalComment( params )
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe( data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                       hideModal("#approvalCommentsModel");
                        setTimeout(() => {
                            this.memoText = this.memoTextModal;
                            let refreshData = {
                                "gWorkOrderResponse":         data.gWorkOrder,
                                "snSpecInstructionsResponse": data.snSpecInstructions
                            };
                            this.notifyParentToUpdateData(refreshData);
                            // Send notification after successful save comments for Work Instructions
                            if (this.screenName === "workInstruction" && this.parentVm) {
                                this.parentVm.sendNotificationWithValue(0, this.parentVm.domain.workInstructions().selectedWo?.workOrder, this.parentVm.domain.wiLockModuleCode);
                            }
                            this.unlockGenericRecord();
                            this.updateDmWhereUsedList();
                        }, 0);
                    }
                } );
        });
    }

    clearComments(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.updatecommentsAttachComponent ]).then(() => {
            this.memoTextModal = this.memoText;
            this.setAttachmentBars();
            this.unlockGenericRecord();
        });
    }
    approvalGroupFindFormGridClickCancel(): void {
        this.unlockGenericRecord();
    }

    saveCommentAttachments ( attachmentGrp: number ): void {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.attachGrp = attachmentGrp;
    }

    sortApprovals (): void {
        let sortApprovalsReqDto = {
            "businessUnit": this.userData.businessUnit,
            "approvalList": this.gaApprovalsGridData.filter(row => row.planItem == this.planItem)
        };
        this.gaApprovalsService.sortApprovals( sortApprovalsReqDto )
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe( (data) => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.loadGAApprovalsGrid();
                }
            } );
    }

    getEditorConfigForIns(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.approvalEditor, editorConfig )
    }

    getEditorConfigForComments(): void {
    
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.approvalCommentsEditor, editorConfig)
    }

    setDateCompletedAndCompletedBy(record: any): void {
        if (!this.fromMdWorkOrder) {
            if (record.dateModified) {
                this.dateCompleted = dateToFrmtDateDetailedWithoutAmPm(record.dateModified);
            }
            if (record.whoModified) {
                this.whoCompleted = record.whoModified;
            }
        }
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.updatecommentsAttachComponent.settings();
        this.updatecommentsAttachSettings = {
            ...currentSettings,
            prevAttachGrp: this.previousMemoAttachement,
            attachmentGrp: this.parentObject.attachGrpAppr,
            planNumber: this.planNumber?.toString(),
            planRevision: this.planRevision?.toString()
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updatecommentsAttachSettings],
            this.updatecommentsAttachComponent.attachmentService,
            this.updatecommentsAttachComponent.lang()
        );
    }
}// Missing CommonModule export
