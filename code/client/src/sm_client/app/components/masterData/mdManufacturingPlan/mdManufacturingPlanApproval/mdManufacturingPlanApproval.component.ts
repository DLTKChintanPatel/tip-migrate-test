// // 'use strict';
import BaseComponentController from '../../../baseComponent.controller';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild, effect } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MdManufacturingPlanApprovalService } from './mdManufacturingPlanApproval.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MdManufacturingPlanDomain } from '../mdManufacturingPlan.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { SfePwadmin } from 'src/sm_client/app/common/dataservice/domain/sfePwadmin.model';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GPlanAppr } from 'src/sm_client/app/common/dataservice/domain/gPlanAppr.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { MdManufacturingPlanCommonController } from '../mdManufacturingPlanCommon.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

@Component({
	selector: 'md-manufacturing-plan-approval',
    templateUrl: './mdManufacturingPlanApproval.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        ReassigneeFindFormComponent
    ],
})
export class MdManufacturingPlanApprovalComponent extends MdManufacturingPlanCommonController implements OnInit, OnDestroy{
    mdManufacturingPlanApprovalService: MdManufacturingPlanApprovalService;
    readonly refreshDataSource = signal<number>(0);
    readonly gaApprovalsGridContainer = signal<string>('mfgPlanApprovalsGridContainer');
    readonly gaListConfigGenericName = signal<string>('mfgPlanApprovalsGridContainerName');
    gaApprovalsgridCanEdit = signal<boolean>(false);
    isAllApproved = signal<boolean>(false);
    isAllNotPlanItemSelected = signal<boolean>(false);
    checkDisabled = signal<boolean>(false);
    domain: MdManufacturingPlanDomain;
    sfeSetup: SfePwadmin;
    angularDataService: AngularDataService;
    planRevision: any;
    planNumber: any;
    ApprUserName = signal<any>(null);
    planItem: string;
    businessUnit: any;
    itemValue: any;
    parentObject: any;
    specInstSn: any;
    revision: any;
    planApprovalStatus: any;
    planApprovalType: any;
    viewOnly = signal<boolean>(false);
    dateCompleted: any;  // Readonly display field
    whoModified: any;  // Readonly display field
    commentsAttachSettings = signal<TipAttachmentSettings | null>(null);
    authorizedOnly = signal<boolean>(false);
    selectedRowDataList = signal<any[]>([]);
    memoText: string;  // DevExtreme HTML editor with two-way binding
    gaApprovalsGridData = signal<GPlanAppr[]>([]);
    planAccessType: string;
    gaApprovalsGridConfig = signal<any>(null);
    gaApprovalsGridComponent = viewChild<GridComponent>('gaApprovalsGridComponent');
    gaApprovalsGridHelper = signal<GridHelper | null>(null);
    gaRowData: any[] & Promise<any[]>;
    selectedRowData: any[] & Promise<any[]>;
    messageDialogBoxService: MessageDialogBoxService;
    addApprovalGrp = signal<boolean>(false);
    currentSelectedIndex: number;
    nextStatus: any;
    ApprPassword = signal<any>(null);
    validatedApproverLoginId: any = null;
    memoTextModal: string;  // DevExtreme HTML editor with two-way binding
    displayDetail = signal<boolean>(false);
    reassigneeFindFormRef = viewChild(ReassigneeFindFormComponent);
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    memoTextModalContainer = viewChild<DxHtmlEditorComponent>('memoTextModalContainer');
    instructionsMemoContainer = viewChild<DxHtmlEditorComponent>('instructionsMemoContainer');
    updateCommentsAttachmentBar = viewChild<TipAttachmentBarComponent>('updateCommentsAttachment');
    updatecommentsAttachSettings = signal<TipAttachmentSettings | null>(null);
    originalCommentAttachmentGrpAppr: number;
       
    constructor(mdManufacturingPlanApprovalService : MdManufacturingPlanApprovalService, angularDataService : AngularDataService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, navigationService: NavigationService, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super("mdManufacturingPlanApprovals", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, router);
        this.domain = mdManufacturingPlanDomain;
        this.mdManufacturingPlanApprovalService = mdManufacturingPlanApprovalService;
        this.checkDisabled.set(true);
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.activate();
            this.loadGAApprovalsGrid();
            if (this.domain?.currentSelectedRecord?.planNumber) {
                this.lockStatusCheck(this.domain.currentSelectedRecord.planNumber, this.notificationService, this.domain);
            }
        });

        if (this.objectIsEmpty(this.domain.sfeSetup)) {
            this.getSfeSetup();
        } else {
            this.sfeSetup = this.domain.sfeSetup;
        }

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.viewOnly.set(true);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        // Setup effects for lazy-loaded components
        effect(() => {
            const component = this.reassigneeFindFormRef();
            if (component) {
                this.reassigneeFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        // Setup effect for grid initialization
        effect(() => {
            const gridRef = this.gaApprovalsGridComponent();
            if (gridRef) {
                this.gaApprovalsGridHelper.set(new GridHelper(
                    this.angularDataService,
                    this.gaApprovalsGridContainer(),
                    this.gaListConfigGenericName(),
                    gridRef.getGridInstance()
                ));
                this.gaApprovalsGridConfig.set(this.getApprovalsGridConfig());
                this.loadGAApprovalsGrid();
            }
        }, { allowSignalWrites: true });

        // Setup effects for HTML editors
        effect(() => {
            const editor = this.memoTextModalContainer();
            if (editor && editor.instance) {
                this.setMemoTextModalEditorConfig(editor);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const editor = this.instructionsMemoContainer();
            if (editor && editor.instance) {
                this.setinstructionsMemoEditorConfig(editor);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit() {
        super.onInit();
        this.domain.routeScreenReadOnly.set(false);
        this.planAccessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";
        this.domain.isScreenReadOnly.set(this.domain?.currentSelectedRecord?.rStatus == 'I' || this.planAccessType != 'E' || this.domain.getDisableUpdatedPlanStatus());
        this.activate();
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.getLatestManufacturingPlan();
        // Grid initialization and HTML editor config moved to effects in constructor
    }

    refreshParentData() {
        let params = {
            "planNumber":   this.planNumber,
            "planRevision": this.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        this.mdManufacturingPlanApprovalService.getMfgPlanByNumberAndRevision(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.gManufacturingPlan) {
                lodash.merge(this.domain.currentSelectedRecordOriginalData, data.gManufacturingPlan);
                lodash.merge(this.domain.currentSelectedRecord, data.gManufacturingPlan);
                this.domain.latestManufacturingPlan = lodash.cloneDeep(this.domain.currentSelectedRecord);
                this.domain.setDisableUpdatedPlanStatus(false);
                this.domain.dispatchEvent("MANUFACTURING_PLAN_RECORD_CHANGED");
            }
        });
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.angularDataService.getSFEPwAdmin(params).pipe(map(response => response.body ))
            .subscribe(data => {
                this.sfeSetup = data.sfePwAdmin;
            });
    }

    activate() {
        super.activate();
        this.ApprUserName.set(this.userData.loginId);
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.planItem  = "PLAN HEADER";
            this.planNumber  = this.domain.currentSelectedRecord.planNumber;
            this.planRevision  = this.domain.currentSelectedRecord.planRevision;
            this.businessUnit  = this.domain.currentSelectedRecord.businessUnit;
            this.itemValue  = this.domain.currentSelectedRecord.partNumber;
            this.parentObject  = this.domain.currentSelectedRecord;
            this.specInstSn  = this.domain.currentSelectedRecord.specInstSn;
            this.revision  = this.domain.currentSelectedRecord.auditRevision;
            this.planApprovalStatus  = this.domain.currentSelectedRecord.planApprovalStatus;
            this.planApprovalType = this.domain.currentSelectedRecord.planningApprovalType;
            this.viewOnly.set(this.domain.isScreenReadOnly());
            this.dateCompleted = lodash.cloneDeep(this.angularDataService.dateToFrmtDateDetailedWithoutAmPm(this.parentObject.dateModified));
            this.whoModified = this.parentObject.whoModified;
            this.setAttachmentBars();
            if (this.authorizedOnly() == null) {
                this.authorizedOnly.set(false);
            }
            this.memoText = "";
            this.selectedRowDataList.set([]);
            this.loadCommentMemoText();
            this.refreshDataSource.update(v => v + 1);
            this.originalCommentAttachmentGrpAppr = this.parentObject.attachGrpAppr;

            if (this.domain.currentSelectedRecord.planNumber > 0) {
                this.lockStatusCheck(this.domain.currentSelectedRecord.planNumber, this.notificationService, this.domain);
            }
        }
    }

    doOtherApprovalsHasStatus() {
        let flag = true;
        this.gaApprovalsGridData().forEach(row => {
            if (row.planItem != this.planItem && !row.planApprovalStatus) {
                flag = false;
            }
        });
        return flag;
    }

    isViewOnly() {
        return this.viewOnly() || this.objectIsEmpty(this.parentObject) || this.planApprovalStatus == "APPROVED" ||
                this.planAccessType != 'E' || !this.domain.ifMfgPlanLatest();
    }

    loadGAApprovalsGrid() {
        let param = {
            "planNumber":     this.planNumber,
            "planRevision":   this.planRevision,
            "authorizedOnly": this.authorizedOnly(),
            "businessUnit":   this.businessUnit
        };

        if (param.planNumber && param.planRevision) {
            this.mdManufacturingPlanApprovalService.getGAApprovalsData(param)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        let gridData: GPlanAppr[] = [];
                        if (this.authorizedOnly() === true) {
                            for (let i = 0; i < data.gplanApprList.length; i++) {
                                if (this.objectIsEmpty( data.gplanApprList[i].planApprovalStatus )) {
                                    gridData.push(data.gplanApprList[i]);
                                }
                            }
                        } else {
                            gridData = data.gplanApprList ? data.gplanApprList : [];
                        }
                        gridData = gridData.sort((a, b) => {
                            if (a.planRevision === b.planRevision) {
                                if (a.planItem == b.planItem) {
                                    return 1;
                                } else {
                                    return 1;
                                }
                            } else {
                                return -1;
                            }
                        });
                        this.gaApprovalsGridData.set(gridData);
                        this.gaApprovalsGridConfig.set(this.getApprovalsGridConfig());
                        let dataGrid = this.gaApprovalsGridComponent()?.getGridInstance();
                        if (dataGrid && dataGrid.getCombinedFilter()) {
                            this.gaApprovalsGridComponent()?.getGridInstance().clearFilter();
                            dataGrid.option('selection.mode', this.isViewOnly() ? 'none' : 'multiple');
                        }
                        this.isAllApproved.set(this.doOtherApprovalsHasStatus());

                        // Auto-select all filtered rows when Authority to Approve is on.
                        // Guard against re-firing when rows are already selected (e.g., user clicked
                        // SELECT ALL before this setTimeout ran), which would otherwise toggle off.
                        if (this.authorizedOnly() === true && gridData.length > 0) {
                            setTimeout(() => {
                                let grid = this.gaApprovalsGridComponent()?.getGridInstance();
                                if (grid && grid.getSelectedRowKeys().length === 0) {
                                    grid.selectAll();
                                }
                            });
                        }
                    }
                });
        }
    }

    setSelectedRowDataList(data) {
        this.selectedRowDataList.set(data ? data : []);
        const selectedList = this.selectedRowDataList();
        for (var i = 0; i < selectedList.length; i++) {
            if (!this.isAllApproved() && selectedList[i].planItem != this.planItem && this.planApprovalStatus == 'WAITING') {
                this.isAllNotPlanItemSelected.set(true);
            } else {
                let selectedFilter = selectedList.filter(function(rec) {
                    return rec.planApprovalStatus == null;
                });
                let remainigFilter = this.gaApprovalsGridData() ? this.gaApprovalsGridData().filter(function(rec) {
                    return rec.planApprovalStatus == null;
                }) : [];
                if (selectedFilter.length != remainigFilter.length) {
                    this.isAllNotPlanItemSelected.set(false);
                    return;
                } else {
                    this.isAllNotPlanItemSelected.set(true);
                }
            }
        }
    }

    getApprovalsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gaApprovalsGridContainer()); //Load default config from Grid Component
        gridConfig.columns = this.mdManufacturingPlanApprovalService.getApprovalsGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 300;
        let self = this;
        gridConfig.selection = {
            "mode": this.isViewOnly() ? 'none' : 'multiple'
        };
        
        gridConfig.onCellClick = (e) => {
            // Body-cell click → replace selection (navigate to single row).
            // Selection-checkbox cell click → skip; DevExtreme natively toggles the row,
            // preserving other selections. Detected via the dx-command-select CSS class
            // that DevExtreme applies to the selection column's cells.
            const cellEl = e.cellElement as HTMLElement | undefined;
            const isSelectionCell = cellEl?.classList?.contains('dx-command-select');
            if (e.data && e.rowType === 'data' && !isSelectionCell) {
                e.component.selectRows(e.key, false);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.setSelectedRowDataList(e.selectedRowsData);
            // this.selectedRowDataList.forEach(row => {
            //     if (!this.isAllApproved && row.planItem != this.planItem && this.planApprovalStatus == 'WAITING') {
            //         this.isAllNotPlanItemSelected.set(true);
            //         return;
            //     } else {
            //         this.isAllNotPlanItemSelected.set(false);
            //     }
            // });

            // let deselectRows = [];
            // this.selectedRowDataList.forEach(row => {
            //     if (row.planItem != this.planItem || row.planApprovalStatus) {
            //         deselectRows.push(row);
            //     }
            // });
            // e.component.deselectRows(deselectRows);
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = this.gaApprovalsGridComponent()?.getGridInstance();
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                this.setSelectedRowDataList(keys);
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.gaRowData = e.component.getSelectedRowsData();
                    this.selectedRowData = this.gaRowData;
                }
            }
        };
        gridConfig.onRowPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info('rowPrepared', e);
            if (e.rowType != 'data') {
                return;
            }
            $(e.rowElement).addClass('myRow').data('keyValue', e.key);
        };
        gridConfig.stateStoring = this.gaApprovalsGridHelper().initGridStateStoring();
        gridConfig.toolbar = this.gaApprovalsGridHelper().getToolBarConfig(gridConfig.columns);
        gridConfig.rowDragging = {
            allowReordering: this.sfeSetup && this.sfeSetup.alwAddRequirement == "T" && !this.isViewOnly(),
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        return gridConfig;
    }

    handleApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.gaApprovalsGridData().indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.gaApprovalsGridData().indexOf(e.itemData);
        const draggingRowKey = this.gaApprovalsGridData()[draggingIndex];
        const targetRowKey = this.gaApprovalsGridData()[targetIndex];
        let draggingSequence = draggingRowKey.asmntOrder;
        let targetSequence = targetRowKey.asmntOrder;
        let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep( targetRowKey );
        this.gaApprovalsGridData().forEach(row => {
            if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                row.asmntOrder += draggingDirection;
            }
        });
        this.gaApprovalsGridData()[targetIndex].asmntOrder += draggingDirection;
        this.gaApprovalsGridData()[draggingIndex].asmntOrder = moveTo.asmntOrder;
        this.gaApprovalsGridData().splice(draggingIndex, 1);
        this.gaApprovalsGridData().splice(targetIndex, 0, draggingRowKey);
        this.gaApprovalsGridComponent()?.getGridInstance().refresh();
        this.gaApprovalsGridComponent()?.getGridInstance().repaint();
        this.sortApprovals();
        
    }

    changeAuthority(event: any) {
        this.authorizedOnly.set(event.value);
        this.activate();
        this.loadGAApprovalsGrid();
    }

    generateOpCodeNotInRoutingMessage(responseMessage, opCodesList) {
        let message = this.getVariMessage(responseMessage);
        let opCodesString = opCodesList[0];
        for (let i = 1; i < opCodesList.length; i++) {
            opCodesString = opCodesString.concat(', ', opCodesList[i]);
        }
        message = message.replace('%1%', opCodesString);
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    async readyForApproval() {
        // TFS-2506384: For DELTEK, validate Part Revision matches Routing Revision before Ready For Approval
        if (this.doesBuHaveDeltekInterfaceProfile()) {
            const currentPartRevision = this.domain.currentSelectedRecord?.partRevision;
            const currentRoutingRevision = this.domain.currentSelectedRecord?.routingRevision;

            if (currentPartRevision !== currentRoutingRevision) {
                let preventMessage = this.getVariMessage('PART_REV_MISMATCH_WITH_ROUTING_REV_PREVENT')
                    .replace('%1%', currentPartRevision)
                    .replace('%2%', currentRoutingRevision);

                await this.messageDialogBoxService.show(preventMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                // Cancel the Ready For Approval operation
                return;
            }
        }

        let message = this.lang().SETTING_THIS_PLAN_FOR_READY_FOR_APPROVAL_WARNING;
        const response = await this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO);
        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
            if (!this.validateOperationStepsList(this.domain.mfgPlanReportOpStepGridData) ) {
                return;
            }
            if (this.doOtherApprovalsHasStatus()) {
                //checking lock status of plan associated records
                let isPlanAssociatedRecordLocked = await this.getPlanAssociatedLockedRecordsStatus(this.planNumber, this.planRevision, this.businessUnit, "READY_FOR_APPROVAL");
                if (isPlanAssociatedRecordLocked) {
                    return;
                }
                if (this.checkForOutdatedPlanAndlockRecord()) {
                    this.viewOnly.set(true);
                    return;
                }
                this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                let params = {
                    "specInstSn":            this.specInstSn,
                    "planItem":              this.planItem,
                    "planNumber":            this.planNumber,
                    "businessUnit":          this.businessUnit,
                    "itemValue":             this.itemValue,
                    "gPlanningApprovalType": this.planApprovalType,
                    "planRevision":          this.planRevision,
                };
                this.mdManufacturingPlanApprovalService.readyForApproval(params).subscribe(data => {
                    this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                    if (data.message) {
                        if (data.message === "OP_CODE_NOT_ADDED_TO_ROUTING") {
                            this.generateOpCodeNotInRoutingMessage(data.message, data.opCodesNotInRouting);
                        } else {
                            this.showWarningMessage(data.message);
                        }
                        if (data.message === "ONE_OR_MORE_APPROVAL_RECORDS_ASSOCIATED_WITH_THIS_PLAN_REVISION_HAVE_NOT_BEEN_SATISFIED_PLEASE_REVIEW_THE_PLAN_APPROVAL_LIST") {
                            this.refreshParentData();
                        }
                    } else if (data.gPlanApprResponse && data.gPlanApprResponse.planApprovalStatus == "APPROVED" && data.workOrderList && data.workOrderList.length > 0) {
                        let message = this.getVariMessage("THE_ROUTING_ASSOCIATED_TO_THIS_MANUFACTURING_PLAN_HAS_BEEN_APPLIED_TO_THE_FOLLOWING_RELEASED_WORK_ORDERS_LIST");
                        message = message.replace("%1%", data.workOrderList.join(','));
                        this.showWarningMessage(message).then(res => {
                            this.refreshParentData();
                        });
                    } else {
                        this.refreshParentData();
                    }
                });
            } else {
                this.showWarningMessage("ONE_OR_MORE_APPROVAL_RECORDS_ASSOCIATED_WITH_THIS_PLAN_REVISION_HAVE_NOT_BEEN_SATISFIED_PLEASE_REVIEW_THE_PLAN_APPROVAL_LIST");
            }
        }
    }

    cancelPlanApproval () {
        let message = this.getVariMessage('DO_YOU_WISH_TO_CANCEL_PLAN_APPROVAL');
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (this.checkForOutdatedPlanAndlockRecord()) {
                    this.viewOnly.set(true);
                    return;
                }
                this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                let params  = {
                    "planItem":              this.planItem,
                    "itemValue":             this.itemValue,
                    "specInstSn":            this.specInstSn,
                    "planNumber":            this.planNumber,
                    "businessUnit":          this.businessUnit,
                    "planRevision":          this.planRevision,
                    "gPlanningApprovalType": this.planApprovalType,
                };
                this.mdManufacturingPlanApprovalService.cancelPlanApproval(params).subscribe(data => {
                    this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.refreshParentData();
                    }
                });
            }
        });
    }

    isSelectedRowPlanHeader(): boolean {
        const selectedList = this.selectedRowDataList();
        return selectedList.length > 0 && selectedList.some(row => row.planItem === 'PLAN HEADER');
    }

    addRequirement() {
        if (this.checkForOutdatedPlanAndlockRecord()) {
            this.viewOnly.set(true);
            return;
        }
        this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        this.addApprovalGrp.set(true);
        this.reassigneeFindForm.loadComponent().then(component => component.showPersonApprovalFindForm());
    }

    createCAApprovalGroup(newWhoResp) {
        const gridData = this.gaApprovalsGridData();
        const seen = new Set<string>();
        const approvalList = [];

        for (const row of gridData) {
            if (row.planItem === 'PLAN HEADER') continue;
            const key = `${row.planItem}|${row.itemValue}|${row.specInstSn}`;
            if (seen.has(key)) continue;
            seen.add(key);

            approvalList.push({
                "planItem":     row.planItem,
                "itemValue":    row.itemValue,
                "specInstSn":   row.specInstSn,
                "planNumber":   this.planNumber,
                "planRevision": this.planRevision,
                "businessUnit": this.businessUnit,
                "revision":     row.revision || ("" + this.revision),
                "approvedBy":   newWhoResp,
            });
        }

        let params = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "businessUnit":       this.businessUnit,
            "planApprovalStatus": "NULL",
            "approvalList":       approvalList
        };
       // angular.element('#findAssigneeModel').modal('hide');
        hideModal("#findAssigneeModel");
        this.mdManufacturingPlanApprovalService.createUpdatePlanApprovals(params).subscribe(data => {
            this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
            let message = data.message;
            if (message) {
                this.showWarningMessage(message);
            } else {
                this.loadGAApprovalsGrid();
            }
        });
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    validateApproval(status, index = 0) {
        if (index == this.selectedRowDataList().length) {
            this.markApprovalAs(status);
            return;
        }
        if (this.checkForOutdatedPlanAndlockRecord()) {
            this.viewOnly.set(true);
            return;
        }
        this.currentSelectedIndex = index;
        this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);

        // Use validated approver if available, otherwise use current user
        let loginIdToValidate = this.validatedApproverLoginId ? this.validatedApproverLoginId : this.userData.loginId;

        let params = {
            "loginid":            loginIdToValidate,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowDataList()[this.currentSelectedIndex].approvedBy,
            "moduleName":         'SFE'
        };
        this.mdManufacturingPlanApprovalService.validateApprovedGrp(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                    this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                } else {
                    if (data.isValid == true) {
                        this.validateApproval(status, this.currentSelectedIndex + 1);
                    } else {
                        this.nextStatus = status;
                        showModal("#changeApprovalModel");
                    }
                }
            });
    }

    changeAppr() {
        if (!this.ApprUserName() && !this.ApprPassword()) {
            this.showWarningMessage("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING");
        } else {
            let params = {
                "loginid":            this.ApprUserName(),
                "passwd":             this.ApprPassword(),
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowDataList()[this.currentSelectedIndex].approvedBy,
                "userChanged":        true,
                "moduleName":         'SFE'
            };
            //angular.element('#changeApprovalModel').modal('hide');
            hideModal("#changeApprovalModel");
            this.mdManufacturingPlanApprovalService.validateApprovedGrp(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message) {
                        this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                        this.showWarningMessage(data.message);
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            this.validatedApproverLoginId = this.ApprUserName();
                            // Clear only username and password, NOT validatedApproverLoginId
                            this.ApprUserName.set(null);
                            this.ApprPassword.set(null);
                            this.validateApproval(this.nextStatus, this.currentSelectedIndex + 1);
                        } else {
                            this.apprModelClear();
                            showModal("#changeApprovalModel");
                           // angular.element('#changeApprovalModel').modal('show');
                        }
                    }
                });
        }
    }

    markApprovalAs(status) {
        if (this.checkForOutdatedPlanAndlockRecord()) {
            this.viewOnly.set(true);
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
        this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        let uniqueResult = "";
        uniqueResult = [ ... new Set(this.selectedRowDataList().map(row => row.approvedBy)) ].join(',');
        message = message.replace("%1%", uniqueResult);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.continueMarkApprovalAs(status);
                } else {
                    this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                }
            });
    }

    continueMarkApprovalAs(status) {
        let params = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "planApprovalStatus": status,
            "businessUnit":       this.businessUnit,
            "approvalList":       this.selectedRowDataList(),
            "validatedApproverLoginId": this.validatedApproverLoginId
        };
        this.mdManufacturingPlanApprovalService.createUpdatePlanApprovals(params).subscribe(data => {
            this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
            if (data.message) {
                this.showWarningMessage(data.message);
                // Clear on error too
                this.validatedApproverLoginId = null;
            } else {
                // let approved = false;
                if (data.approvalList && data.approvalList.length) {
                    let approved  = false;
                    data.approvalList.forEach(approval => {
                        if (approval.planItem == this.planItem &&
                            approval.itemValue == this.itemValue &&
                            approval.planApprovalStatus == "APPROVED") {
                            approved = true;
                        }
                    });
                    if (approved && data.workOrderList && data.workOrderList.length) {
                        let message = this.getVariMessage("THE_ROUTING_ASSOCIATED_TO_THIS_MANUFACTURING_PLAN_HAS_BEEN_APPLIED_TO_THE_FOLLOWING_RELEASED_WORK_ORDERS_LIST");
                        message = message.replace("%1%", data.workOrderList.join(','));
                        this.showWarningMessage(message);
                    }
                }
                this.refreshParentData();
                this.loadGAApprovalsGrid();
            }
            // Clear the validated approver login ID after approval completes
            this.validatedApproverLoginId = null;
        });
    }

    apprModelClear() {
        this.ApprUserName.set(null);
        this.ApprPassword.set(null);
        this.validatedApproverLoginId = null;
    }

    loadCommentMemoText() {
        let params = {
            "moduleType":   this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
            "rStatus":      "A",
            "mtsn":         this.parentObject.approvalMtsn ? this.parentObject.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.mdManufacturingPlanApprovalService.getMemoText(params)
            .subscribe(res => {
                if (res.message) {
                    this.showWarningMessage(res.message);
                } else {
                    this.memoText = res.text;
                    this.memoTextModal = this.memoText;
                }
            });
    }

    addMemoText() {
        if (this.checkForOutdatedPlanAndlockRecord()) {
            this.viewOnly.set(true);
            return;
        }
        this.setAttachmentBars();
        showModal("#approvalCommentsModel");
       // angular.element('#approvalCommentsModel').modal('show');
    }

    //attachement related changes
    saveComments() {
        TipAttachmentBarComponent.saveAttachmentBars([ this.updateCommentsAttachmentBar() ]).then(() => {
            let params = {
                "approvalDescription": this.memoTextModal,
                "planItem":            this.planItem,
                "gOperation":          this.planItem == "OPERATION CODE" ? this.parentObject : null,
                "snSpecInstructions":  this.planItem == "INSTRUCTIONS" ? this.parentObject : null,
                "gRouteCode":          this.planItem == "ROUTING" ? this.parentObject : null,
                "gManufacturingPlan":  this.planItem == "PLAN HEADER" ? this.parentObject : null,
                "businessUnit":        this.userData.businessUnit
            };

            this.mdManufacturingPlanApprovalService.updateApprovalComment(params)
                .subscribe(data => {
                    this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        hideModal("#approvalCommentsModel");
                        this.memoText = this.memoTextModal;
                        this.setWithUpdatedValue(data);
                        this.updateDmWhereUsedList();
                        this.originalCommentAttachmentGrpAppr = this.parentObject.attachGrpAppr;
                    }
                });
        });
    }

    updateDmWhereUsedList(): void {
        const settings = this.updateCommentsAttachmentBar()?.settings();
        this.updatecommentsAttachSettings.set({
            ...settings,
            prevAttachGrp: this.originalCommentAttachmentGrpAppr,
            attachmentGrp: this.parentObject.attachGrpAppr,
            planNumber: this.domain.currentSelectedRecord.planNumber,
            planRevision: this.domain.currentSelectedRecord.planRevision
        });

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updatecommentsAttachSettings()],
            this.updateCommentsAttachmentBar()?.attachmentService,
            this.updateCommentsAttachmentBar()?.lang()
        );
    }

    setWithUpdatedValue(data) {
        if (this.planItem == "PLAN HEADER" && data.gManufacturingPlan) {
            lodash.merge(this.domain.currentSelectedRecord, data.gManufacturingPlan);
            this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.domain.manufacturingPlanListGridData[this.domain.currentRecordIndex()] = this.domain.currentSelectedRecord;
            this.domain.manufacturingPlanListGridDataResult[this.domain.currentRecordIndex()] = this.domain.currentSelectedRecord;
            this.parentObject = this.domain.currentSelectedRecord;
        }
    }

    clearComments() {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.updateCommentsAttachmentBar() ]).then(() => {
            this.memoTextModal = this.memoText;
            this.setOrignalCommentAttachGrpApprOnCancel();
            this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        });
    }

    setOrignalCommentAttachGrpApprOnCancel() {
        const settings = this.commentsAttachSettings();
        if (settings) {
            settings.attachmentGrp = this.originalCommentAttachmentGrpAppr;
        }
        this.parentObject.attachGrpAppr = this.originalCommentAttachmentGrpAppr;
        const updateSettings = this.updatecommentsAttachSettings();
        if (updateSettings) {
            updateSettings.attachmentGrp = this.originalCommentAttachmentGrpAppr;
        }
        this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
    }

    approvalGroupFindFormGridClickCancel(): void {
        this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
    }

    saveCommentAttachments(attachmentGrp) {
        const settings = this.commentsAttachSettings();
        if (settings) {
            settings.attachmentGrp = attachmentGrp;
        }
        this.parentObject.attachGrpAppr = attachmentGrp;
    }

    sortApprovals() {
        let self = this;
        let sortApprovalsReqDto = {
            "businessUnit": this.userData.businessUnit,
            "approvalList": this.gaApprovalsGridData().filter(row => row.planItem == this.planItem)
        };
        this.mdManufacturingPlanApprovalService.sortApprovals(sortApprovalsReqDto)
            .subscribe((data) => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    self.loadGAApprovalsGrid();
                }
            });
    }

    isReadyForApprovalDisabled() {
        if ((this.sfeSetup && this.sfeSetup.alwAssocMfgPlan != 'T') || this.isViewOnly() || this.planApprovalStatus != 'NEW' ) {
            return true;
        } else {
            this.dateCompleted = '';
            this.whoModified = '';
            return false;
        }
    }

    isCancelPlanApprovalDisabled() {
        if ((this.sfeSetup && this.sfeSetup.alwAssocMfgPlan != 'T') || this.isViewOnly() || this.planApprovalStatus != 'WAITING' ) {
            return true;
        } else {
            return false;
        }
    }

    getEditorConfigIns() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'memoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        return editorConfig;
    }

    getEditorConfigModal() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = false;
        editorConfig.bindingOptions = {
            "value":    'memoTextModal',
            "readOnly": 'false',
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        return editorConfig;
    }

    toggleHeader() {
        this.domain.displayDetail.set(!this.domain.displayDetail());
    }

    setMemoTextModalEditorConfig(editor: DxHtmlEditorComponent){
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(editor, editorConfig);
    }

    setinstructionsMemoEditorConfig(editor: DxHtmlEditorComponent){
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(editor, editorConfig);
    }

    setAttachmentBars() {
        this.commentsAttachSettings.set({
            "isViewOnly":          true,
            "moduleType":          'G',
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.parentObject.attachGrpAppr ? this.parentObject.attachGrpAppr : 0,
            "viewingDoc":          false
        });

        this.updatecommentsAttachSettings.set({
            "isViewOnly":          false,
            "moduleType":          'G',
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.parentObject.attachGrpAppr ? this.parentObject.attachGrpAppr : 0,
            "viewingDoc":          false
        });

        this.setupAttachBars(this.commentsAttachSettings());
        this.setupAttachBars(this.updatecommentsAttachSettings());
    }

    canApprovePlan() {
        return this.isViewOnly() || this.planApprovalStatus != 'WAITING' 
            || (this.planApprovalStatus == 'WAITING' && !this.isAllApproved() && !this.isAllNotPlanItemSelected());
    }

    getApprovedBy(): String {
        return this.selectedRowDataList()?.[this.currentSelectedIndex]?.approvedBy ?? "";
    }

    cleanup(eventType, transitionInfo?) {
        switch (eventType) {
            case "stateChange":
                super.cleanup();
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
}

