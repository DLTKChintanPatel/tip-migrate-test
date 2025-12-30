import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmProcessService } from '../dmProcess.service';
import { DmApprovalsService } from './dmApprovals.service';
import { generateRecordLockInfoMessage } from 'src/sm_client/app/utils/recordLockUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import config from 'devextreme/core/config';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { DmApprRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmApprRequestDTO.model';
import $log from 'hlog';
import lodash from 'lodash';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { copyProperties, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DmSortApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmSortApprovalRequestDTO.model';

enum ApprovalAction {
    APPROVE = 'approve',
    REJECT = 'reject'
}
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DmAppr } from 'src/sm_client/app/common/dataservice/domain/dmAppr.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

export type changeApprType = {
    from?: string;
    userId?: string;
    password?: string;
}

@Component({
    selector: 'dm-approvals',
    templateUrl: './dmApprovals.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipTrimSpaceModule
    ]
})
export class DmApprovals extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	dmApprovalsGridContainer: string;
	todayDate: Date;
	internalUser: boolean;
	dmApprovalsgridCanEdit: boolean;
	changeAppr: changeApprType;
	nextOrder: number;
	commentsAttachSettings: TipAttachmentSettings;
	updatecommentsAttachSettings: TipAttachmentSettings;
	isStatusViewOnly: boolean;
	selectedRowData: DmAppr;
	selectedRowIndex: number;
	addApprovalGrp: boolean;
	showInvalidLogin: boolean;
	descriptionText: string;
	memoChanged: boolean;
	descriptionTextUpdate: string;
	currentRevision: string;
	dmApprovalsGridConfig: TipGridConfig<DmAppr>;
    gridHelper: GridHelper;
    previousMemoAttachement: number;
    @ViewChild('dmApprovalsGrid') dataGrid: GridComponent;
    @ViewChild("dmApprovalsAttachment") dmApprovalsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("approvalCommentsModalAttachment") approvalCommentsModalAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("instructionsMemoContainer") instructionsMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("modalInstructionsMemoContainer") modalInstructionsMemoContainerComponent: DxHtmlEditorComponent;

	constructor(private dmApprovalsService: DmApprovalsService, tipSharedService: TipSharedService, domain: DmProcessDomain, dmProcessService: DmProcessService, notificationService: NotificationService, protected router: Router) {
		super('dmApprovals', domain, tipSharedService, dmProcessService, notificationService, router);
    }
	ngOnInit(): void {
		super.onInit();
        this.disObsoleteBtn(false);
		this.stateName = this.navigationService.getCurrentState().name;
        this.dmApprovalsGridContainer = 'dmApprovalsGridContainer';
        this.todayDate = new Date();
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.dmApprovalsgridCanEdit = false;
        this.changeAppr = {};
        this.domain.sName = this.stateName;
        this.nextOrder = 0;
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.dmApprovalsGridConfig = this.getApprovalsGridConfig();
            });
        }

		this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
        this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.domain, 'SET_SCREEN_VIEW_ONLY', () => {
            this.domain.setScreenViewOnly(true)
        });

		config({
			forceIsoDateParsing: false,
		})
	}
	ngOnDestroy(): void {
		super.onDestroy();
		config({
			forceIsoDateParsing: true,
		})
	}
	ngAfterViewInit(): void {
        if (!isObjectNullOrEmpty(this.lang())) {
			this.dmApprovalsGridConfig = this.getApprovalsGridConfig();
        }
		this.activate();
        
        this.getEditorConfig();
	}

    activate(): void {
        super.activate();
        this.deployAttachBars();
        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show( this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.domain.setScreenViewOnly(false);
                    if (data.lockedBy != this.userData.loginId) {
                        this.domain.setScreenViewOnly(true);
                        let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.subscribeRecordLockUpdate(this.domain.dmData.dmRecord);
                }
            }
        });
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }
        this.applyMenuItemAccess();
        this.setApprovalData();
    }

    deployAttachBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "DM",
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
            "moduleType":          "DM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.updatecommentsAttachSettings);
        this.domain.allAttachmentBarComponents = [ this.approvalCommentsModalAttachmentComponent ];
    }

    applyMenuItemAccess() {
        if (this.userData.menuAccessMap.DMtsApprovals659 && this.userData.menuAccessMap.DMtsApprovals659.accessType === "E"
        && this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
            this.isStatusViewOnly = false || this.isDifferentBusinessUnit();
        } else {
            this.isStatusViewOnly = true;
        }
    }

    getApprovalsGridConfig(): TipGridConfig<DmAppr> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmApprovalsGridContainer);  //Load default config from Grid Component
        gridConfig.columns = this.dmApprovalsService.getApprovalsGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.sorting =  {
            "mode": 'none'
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
                this.selectedRowIndex = e.rowIndex;
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = this.dataGrid.getGridInstance();
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0  && !this.selectedRowIndex) {
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRowData = e.component.getSelectedRowsData()[0];
                    this.selectedRowIndex = 0;
                } else {
                    this.selectedRowData = e.component.getSelectedRowsData()[0];
                }
            }
        };
        gridConfig.onRowPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info('rowPrepared', e);
            if (e.rowType != 'data') {
                return;
            }
        };
        gridConfig.hoverStateEnabled = true;
        gridConfig.rowDragging = {
            allowReordering: this.domain.pwAdmin.alwApprGroupAdd == "T",
            onReorder: this.handleDmApprovalReorder.bind(this),
            showDragIcons: false
        };
        return gridConfig;
    }

    handleDmApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.domain.dmData.approvals.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.domain.dmData.approvals.indexOf(e.itemData);
        const draggingRowKey = this.domain.dmData.approvals[draggingIndex];
        const targetRowKey = this.domain.dmData.approvals[targetIndex];
        if (draggingRowKey.docRev == this.currentRevision && targetRowKey.docRev == this.currentRevision) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.domain.dmData.approvals.forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            this.domain.dmData.approvals[targetIndex].asmntOrder += draggingDirection;
            this.domain.dmData.approvals[draggingIndex].asmntOrder = moveTo.asmntOrder;
            this.domain.dmData.approvals.splice(draggingIndex, 1);
            this.domain.dmData.approvals.splice(targetIndex, 0, draggingRowKey);
            this.dataGrid.getGridInstance().refresh();
            this.dataGrid.getGridInstance().repaint();
            this.sortApprovals();
        }
    }

    addRequirement(): void {
        this.lockDmRecord(this.selectedRowData?.dmsn);
        this.addApprovalGrp = true;
        this.domain.reassignFindFormSettings = {
            fromModule: "DM_APPROVALS",
            context: this
        }
        this.domain.reassignFindForm.loadComponent()
            .then(element => {
                element.showPersonApprovalFindForm(false);
            })
    }

    //mark not applicable
    yesMarkNotAppli(): void {
        let params = {
            "dmApprPk":       this.selectedRowData.dmApprPk,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     this.userData.loginId,
            "businessUnit":   this.selectedRowData.businessUnit,
            "presp":          this.selectedRowData.presp,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "approvalStatus": 'N/A',
            "isNew":          false,

        };
        this.saveOrUpdateDmAppr(params);
    }

    //mark as approved
    markAsApproved(approval: string): void {
        let params = {
            "dmApprPk":       this.selectedRowData.dmApprPk,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     approval,
            "businessUnit":   this.selectedRowData.businessUnit,
            "presp":          this.selectedRowData.presp,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "approvalStatus": 'ACC',
            "isNew":          false
        };
        this.saveOrUpdateDmAppr(params);
    }

    approvalGroupClickOk(newWhoResp: string): void {
        this.incrementOrd();
        let params: DmApprRequestDTO = {
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     null,
            "businessUnit":   this.userData.businessUnit,
            "datetimeAppr":   null,
            "presp":          newWhoResp,
            "asmntOrder":     this.nextOrder,
            "approvalStatus": "",
            "isNew":          true

        };
        this.saveOrUpdateDmAppr(params);
    }

    incrementOrd(): void {
        let lastOrder = Math.max(...this.domain.dmData.approvals.map(item => item.asmntOrder));
        this.nextOrder = lastOrder + 1;
    }

    //mark as reject
    markAsReject(approval: string): void {
        let params = {
            "dmApprPk":       this.selectedRowData.dmApprPk,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     approval,
            "businessUnit":   this.selectedRowData.businessUnit,
            "presp":          this.selectedRowData.presp,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "approvalStatus": 'REJ',
            "isNew":          false
        };
        this.saveOrUpdateDmAppr(params);
    }

    saveOrUpdateDmAppr(params: DmApprRequestDTO): void {
        this.dmApprovalsService.saveOrUpdateDmAppr(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                if (data.message === "SELECT_LOGINID_OR_APPROVAL_GRP") {
                    this.showDmApprovalsWarning();
                } else if (data.message === "DUPLICATE_LOGINID_APPROVAL_GRP") {
                    this.showDmApprovalsWarning();
                } else if (data.message === "APPROVALS_CONTROLLED_AT_PARENT_LEVEL_WARN") {
                    params.byPassPntControl = true;
					this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
					.then((response: string) => {
						if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
							this.saveOrUpdateDmAppr(params);
						} else {
							this.unlockDocument();
						}
					});
                } else if (data.message === "PROCESS_TO_NEXT_STATE") {
                    this.domain.dmData.approvals = data.dmApprGroup;
                    //reset domain copy
                    this.domain.makeDmCopy();
                    this.unlockDocument();
                    this.domain.dispatchEvent("PROCESS_DM")

                } else if (data.message === "ASSIGN_LOGIN") {
                    this.forceLoginIdOpen(data.loginIdList).then(loginId => {
                        params.reassignTo = loginId;
                        this.saveOrUpdateDmAppr(params);
                    });
                } else {
                    this.showDmApprovalsWarning();
                }
            } else {
                this.domain.dmData.approvals = data.dmApprGroup;
                if (data.dmDocument) {
                    this.domain.dmData.dmRecord = lodash.cloneDeep(data.dmDocument);
                }
                this.loadDMApprovalsGrid();
                //reset domain copy
                this.domain.makeDmCopy();
                if (this.selectedRowIndex + 1 < this.domain.dmData.approvals.length) {
                    this.selectedRowIndex++;
                    let gridInstance = this.dataGrid.getGridInstance();
                    gridInstance.selectRowsByIndexes([this.selectedRowIndex]);
                    this.selectedRowData = this.domain.dmData.approvals[this.selectedRowIndex];
                }
                this.unlockDocument();
            }
        },
        error => {
            $log.error('Error in saveOrUpdateDmAppr:', error);
            this.unlockDocument();
        });
    }

    allowAddReq(): boolean {
        let disable = false;
        if (this.isStatusViewOnly || this.domain.getScreenViewOnly()) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.domain.pwAdmin.alwApprGroupAdd != "T") {
            disable = true;
        }

        return disable;
    }

    allowNotApplicable(): boolean {
        let disable = false;
        if (this.isStatusViewOnly || this.domain.getScreenViewOnly()) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.selectedRowData && this.domain.dmData.dmRecord) {
            if (this.selectedRowData.approvalStatus || this.selectedRowData.docRev != this.domain.dmData.dmRecord.docRev) {
                disable = true;
            }
        } else {
            disable = true;
        }

        if (this.domain.pwAdmin.apprOverride != "T") {
            disable = true;
        }

        return disable;
    }

    allowApproved(): boolean {
        let disable = false;
        if (this.isStatusViewOnly || this.domain.getScreenViewOnly()) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.selectedRowData && this.domain.dmData.dmRecord) {
            if ( this.selectedRowData.approvalStatus || this.selectedRowData.docRev != this.domain.dmData.dmRecord.docRev) {
                disable = true;
            }
        } else {
            disable = true;
        }

        return disable;
    }

    allowReject(): boolean {
        let disable = false;
        if (this.isStatusViewOnly || this.domain.getScreenViewOnly()) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.selectedRowData && this.domain.dmData.dmRecord) {
            if (this.selectedRowData.approvalStatus || this.selectedRowData.docRev != this.domain.dmData.dmRecord.docRev) {
                disable = true;
            }
        } else {
            disable = true;
        }

        return disable;
    }

    allowComments(): boolean {
        let disable = false;
        if (this.isStatusViewOnly || this.domain.getScreenViewOnly()) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }

        return disable;
    }

    markNotAppli(): void {
        this.lockDmRecord(this.selectedRowData?.dmsn);
        this.warningMessage = this.lang().MARK_NOT_APPLICABLE_WARN;
        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
		this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
		.then((response: string) => {
			if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
				this.yesMarkNotAppli();
			} else {
                this.unlockDocument();
            }
		});
    }

    markAsApprovedToggle(): void {
        this.lockDmRecord(this.selectedRowData?.dmsn);
        let params: ValidateApprovedGrpRequestDTO = {
            "loginid":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.presp,
            "moduleName":         "DM"
        };
        this.dmApprovalsService.validateApprovedGrp( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.showDmApprovalsWarning();
                } else {
                    if ( data.isValid == true ) {
                        //current user is allowed to approve
                        this.warningMessage = this.lang().MARK_LINE_AS_APPROVED;
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMarkAsApprovalRejectedMessage(this.warningMessage, ApprovalAction.APPROVE);
                    } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                            this.unlockDocument();
                            this.setItemInLocalStorageAndShowModal('ACC')
                    } else {
                        this.clearChangeAppr();
                        this.changeAppr.from = "APP";
                        showModal('#changeApprovalModel');
                    }
                }
            },
            error => {
                $log.error('Error in validateApprovedGrp:', error);
                this.unlockDocument();
            } );
    }

    markAsRejectToggle(): void {
        this.lockDmRecord(this.selectedRowData?.dmsn);
        let params: ValidateApprovedGrpRequestDTO = {
            "loginid":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.presp,
            "moduleName":         "DM"
        };
        this.dmApprovalsService.validateApprovedGrp( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.showDmApprovalsWarning();
                } else {
                    if ( data.isValid == true ) {
                        //current user is allowed to approve
                        this.warningMessage = this.lang().MARK_LINE_AS_REJECT;
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMarkAsApprovalRejectedMessage(this.warningMessage, ApprovalAction.REJECT);
                    } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                        this.unlockDocument();
                        this.setItemInLocalStorageAndShowModal('REJ');
                    } else {
                        this.clearChangeAppr();
                        this.changeAppr.from = "REJ";
                        showModal('#changeApprovalModel');
                    }
                }
            },
            error => {
                $log.error('Error in validateApprovedGrp:', error);
                this.unlockDocument();
            } );
    }

    setItemInLocalStorageAndShowModal(approvalStatus: string): void {
        window.localStorage.setItem('dmApprPk', this.selectedRowData.dmApprPk.toString());
        window.localStorage.setItem('moduleSn', this.domain.dmData.dmRecord.dmsn.toString());
        window.localStorage.setItem('docRev', this.domain.dmData.dmRecord.docRev);
        window.localStorage.setItem('approvedBy', this.userData.loginId);
        window.localStorage.setItem('businessUnit', this.userData.businessUnit);
        window.localStorage.setItem('presp', this.selectedRowData.presp);
        window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder.toString());
        window.localStorage.setItem('approvalStatus', approvalStatus);
        window.localStorage.setItem('isNew', "false");
        window.localStorage.setItem('moduleName', 'DM');
        window.localStorage.setItem('userChanged', "true");
        window.localStorage.setItem('groupId', this.selectedRowData.presp);
        window.open("../saml/login", '_blank');
        showModal('#newuserDetectMessage');
    }

    validateAppr(): void {
        hideModal('#changeApprovalModel');
        let params: ValidateApprovedGrpRequestDTO = {
            "loginid":            this.changeAppr.userId,
            "passwd":             this.changeAppr.password,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.presp,
            "userChanged":        true,
            "moduleName":         "DM"
        };
        this.dmApprovalsService.validateApprovedGrp( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.showDmApprovalsWarning();
                } else {
                    if ( data.isValid == true ) {
                        if (this.changeAppr.from == "APP") {
                            //current user is allowed to approve
                            this.warningMessage = this.lang().MARK_LINE_AS_APPROVED;
                            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                            this.showMarkAsApprovalRejectedMessage(this.warningMessage, ApprovalAction.APPROVE, true);
                        } else if (this.changeAppr.from == "REJ") {
                            //current user is allowed to reject
                            this.warningMessage = this.lang().MARK_LINE_AS_REJECT;
                            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                            this.showMarkAsApprovalRejectedMessage(this.warningMessage, ApprovalAction.REJECT, true);
                        }
                    } else {
                        this.showInvalidLogin = true;
						showModal('#changeApprovalModel');
                    }
                }
            },
            error => {
                $log.error('Error in validateAppr:', error);
                this.unlockDocument();
            } );
    }

    clearChangeAppr(): void {
        this.showInvalidLogin = false;
        this.changeAppr = {};
    }

    setApprovalData(): void {
        if (!this.domain.dmData?.dmRecord?.dmsn) {
            return;
        }
        this.commentsAttachSettings.attachmentGrp = this.domain.dmData.dmRecord.attachGrpAppr;
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "DM",
            "rStatus":      "A",
            "mtsn":         this.domain.dmData.dmRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            this.dmApprovalsService.getMemoText( descriptionMemoReqDto )
                .subscribe( data => {
                    this.descriptionText = data.text;
                } );
        } else {
            this.descriptionText = '';
        }
        this.assignOrder();
        this.sortApprovals();
    }
    assignOrder(): void {
        for (let i = 0; i < this.domain.dmData.approvals.length; i++ ) {
            this.domain.dmData.approvals[i].asmntOrder = this.nextOrder;
            this.nextOrder++;
        }
    }

    addMemoText(): void {
        this.lockDmRecord(this.selectedRowData?.dmsn);
        this.memoChanged = false;
        this.updatecommentsAttachSettings.attachmentGrp = lodash.cloneDeep(this.domain.dmData.dmRecord.attachGrpAppr);
        this.previousMemoAttachement = this.domain.dmData.dmRecord.attachGrpAppr;
        this.descriptionTextUpdate = lodash.cloneDeep(this.descriptionText);
		showModal('#approvalCommentsModel');
    }

    approvalCommentsModalAttachmentSaveEvent(attachmentGrp: number): void {
        this.updatecommentsAttachSettings.attachmentGrp = attachmentGrp;
    }

    saveComments(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            //call main update function
            let params: DmDocumentManagementRequestDTO = {};
            copyProperties(this.domain.dmData.dmRecord, params);
            params.dmDocumentToKeywordList = lodash.cloneDeep(this.domain.dmData.keyword);
            params.attachGrpAppr = this.updatecommentsAttachSettings.attachmentGrp;
            params.approvalStringMtsn = this.descriptionTextUpdate;
            params.approvalMtsnEdited = true;
            params.docReviewDate = params.docReviewDate ? dateToFrmtDate(params.docReviewDate) : null;
            this.dmApprovalsService.saveOrUpdateDmDocument(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.showDmApprovalsWarning();
                } else if (data.dmDocument) {
                    this.domain.dmData.dmRecord = data.dmDocument;
                    this.domain.makeDmCopy();
                    this.setApprovalData();
                    this.updateDmWhereUsedList();
                    this.unlockDocument();
                }
            });
        });
    }

    cancelComments (): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents);
        this.unlockDocument();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        let warningMessage = this.getVariMessage(this.lang().WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then((response: string) => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.navigate([this.goingToStateWithoutSaving]);
                                    });
                                }
                            });
                        return false
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("/dmprocess") || transitionInfo.goingToState.includes("/dmprocess/dmlist")) {
                    this.unlockDocument(false);
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.instructionsMemoContainerComponent, editorConfig);
        setHtmlConfigToComponent(this.modalInstructionsMemoContainerComponent, editorConfig);
    }

    sortApprovals (): void {
        let sortApprovalsReqDto: DmSortApprovalRequestDTO = {
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit,
            "dmApprList":   this.domain.dmData.approvals
        };
        this.dmApprovalsService.sortApprovals( sortApprovalsReqDto )
            .subscribe( () => {
                this.loadDMApprovalsGrid();
            } );
    }

    loadDMApprovalsGrid (): void {
        let param = {
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.dmApprovalsService.getDMApprovalsData( param )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.domain.dmData.approvals = data.approvalsResponseDTO;
                    this.getCurruntRevision( this.domain.dmData.approvals);
                    this.changeSelection( this.domain.dmData.approvals );
                }
            } );
    }

    getCurruntRevision ( data: DmAppr[] ): void {
        if (data.length != 0 ) {
            let max_rev = data[0].docRev;
            for (let i = 1; i < data.length; i++) {
                if (data[i].docRev > max_rev) {
                    max_rev = data[i].docRev;
                }
            }
            this.currentRevision = max_rev;
        }
    }

    changeSelection(dmApprovalsGridData: DmAppr[]): void {
        for (let record of dmApprovalsGridData) {
            if (record.approvalStatus == null || record.approvalStatus != 'ACC') {
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([record], false);
                dataGrid.refresh();
                break;
            }
        }
    }

    updateDmWhereUsedList(): void {
        const settings = this.approvalCommentsModalAttachmentComponent.settings();
        this.updatecommentsAttachSettings = {
            ...settings,
            prevAttachGrp: this.previousMemoAttachement,
            attachmentGrp: this.domain.dmData.dmRecord.attachGrpAppr,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                null, "Approval Comments", this.domain.dmData.dmRecord.dmsn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updatecommentsAttachSettings],
            this.approvalCommentsModalAttachmentComponent.attachmentService,
            this.approvalCommentsModalAttachmentComponent.lang()
        );
    }

    showDmApprovalsWarning(message?: string): void {
        this.messageDialogBoxService.show(message ? message : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.unlockDocument();
        });
    }

    showMarkAsApprovalRejectedMessage(message: string, action: ApprovalAction, useChangeApprUserId: boolean = false): void {
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then((response: string) => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const userId = useChangeApprUserId ? this.changeAppr.userId : this.userData.loginId;
                    if (action === ApprovalAction.APPROVE) {
                        this.markAsApproved(userId);
                    } else if (action === ApprovalAction.REJECT) {
                        this.markAsReject(userId);
                    }
                    this.unlockDocument();
                } else {
                    this.clearChangeAppr();
                    this.unlockDocument();
                }
            });
    }
    
    cancelChangeAppr(): void {
        this.clearChangeAppr();
        this.unlockDocument();
    }

    approvalGroupFindFormGridClickCancel(): void {
        this.unlockDocument();
    }
}
