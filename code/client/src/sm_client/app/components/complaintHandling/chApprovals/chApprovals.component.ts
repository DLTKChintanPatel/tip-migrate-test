'use strict';

import { ChangeDetectionStrategy, Component, OnInit, OnDestroy, AfterViewInit, ViewChild, effect, viewChild, signal, WritableSignal } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DxHtmlEditorComponent } from "devextreme-angular";
import dxDataGrid, { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import * as lodash from 'lodash';
import { ChAppr } from "src/sm_client/app/common/dataservice/domain/chAppr.model";
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { CHApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/cHApprovalCommentsRequestDTO.model";
import { ChApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chApprovalsListRequestDTO.model";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ChSortApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/chSortApprovalRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { showModal, hideModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isObjectNullOrEmpty, isNullOrEmptyZeroAsNotNull, isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE } from "src/sm_client/app/components/common/enums-angular";
import { ReassignFindFormReassignEvent, ReassignParams } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { getGridInstance, GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { ComplaintHandlingDomain } from "../complaintHandling.domain";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChApprovalsService } from "./chApprovals.service";
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { ChIdentification } from 'src/sm_client/app/common/dataservice/domain/chIdentification.model';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ch-approvals',
    templateUrl: './chApprovals.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipInfoDrilldownComponent
    ],
})
export class ChApprovalsComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateParams: any;
    fromState: string;
    siState: string;
    apprRejectReasons: any[];
    apprRejectReason: any;
    apprRejectComment: string;
    apprRejectReasonConfirmed: boolean;
    apprRejectCommentConfirmed: boolean;
    reqApprRejectReason: boolean;
    reqApprRejectComment: boolean;
    processClick = signal<boolean>(false);
    chApprovalsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chApprovalsGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chApprovalsGridData = signal<ChAppr[]>([]);
    currentRevision = signal<string>("");
    parentScope: ChApprovalsComponent;
    internalUser: boolean;
    chApprovalsGridCanEdit = signal<boolean>(false);
    chApprovalsGridConfig: TipGridConfig<ChAppr>;
    messageDialogBoxService: MessageDialogBoxService;
    chApprovalsGridHelper: GridHelper;
    loginIdGridHelper: GridHelper;
    chApprovalsDataGrid = viewChild<GridComponent>('approvalsGrid');
    loginIdDataGrid = viewChild<GridComponent>('loginIdGrid');
    chPwAdmin: ChPwadmin;
    chApprovalsDataSource: TipGridDataSource<ChAppr>;
    apprUserName = signal<string>("");
    commentsAttachSettings: TipAttachmentSettings;
    updatecommentsAttachSettings: TipAttachmentSettings;
    addApprovalGrp = signal<boolean>(false);
    isStatusViewOnly = signal<boolean>(false);
    selectedRowData: ChAppr;
    chRowData: ChAppr;
    navigationService: NavigationService;
    descriptionText = signal<string>("");
    nextStatusAssignee: string;
    loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
    loginIdGridConfig: TipGridConfig<any>;
    loginIdGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    doProcessToNextStatus = signal<boolean>(false);
    nextOrder: number;
    infoMessage = signal<string>("");
    markAsApprovalMsg = signal<string>("");
    assignToTemp = signal<string>("");
    apprPassword = signal<string>("");
    previousAttachmentGrp = signal<number>(0);
    instructionsMemoComponent = viewChild<DxHtmlEditorComponent>("instructionsMemo");
    instructionsMemoForModalComponent = viewChild<DxHtmlEditorComponent>("instructionsMemoForModal");
    commentsAttachmentComponent = viewChild<TipAttachmentBarComponent>("commentsAttachment");
    commentsAttachmentFormModalComponent = viewChild<TipAttachmentBarComponent>("commentsAttachmentFormModal");
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownComponentRef = viewChild(TipInfoDrilldownComponent);

    constructor(public chApprovalsService: ChApprovalsService, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public chTypeDomain: ChTypeDomain, public complaintHandlingService: ComplaintHandlingService, router: Router) {
        super( 'chApprovals', domain, tipSharedService, notificationService, complaintHandlingService, chTypeDomain, router);

        effect(() => {
            const infoDrill = this.infoDrillDownComponentRef();
            if (infoDrill) {
                this.infoDrillDownComponent.componentSetter(infoDrill);
            }
        });

        // Removed UI-Router reference - replaced with NavigationService

        /* $scope.$on( 'tip:logout', () => {
            // TODO: Fix hlog usage - $log.info( "chClosure tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } ); */
    }
    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.fromState = this.tipSharedService.stateInfoService.getTransitionInfo().previousState;
        this.siState = this.domain.getSiStateData();
        this.processClick.set(false);
        this.chApprovalsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_APPROVALS_GRID_CONTAINER;
        this.chApprovalsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_APPROVALS_GRID_GENERIC_NAME;
        this.loginIdGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GRID_CONTAINER;
        this.loginIdGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GENERIC_NAME;
        this.chApprovalsGridData.set([]);
        this.currentRevision.set("");
        this.parentScope = this;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.chApprovalsGridCanEdit.set(false);
        this.setIsStatusViewOnly( false );
        this.domain.sName = this.lastDotName(this.currentStateName);

        this.chPwAdmin = this.domain.getPwadmin();

        let self = this;
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', ()=> {
            self.chApprovalsGridConfig = self.getApprovalsGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "REASSIGN_FIND_FORM_RETURNED", (payload) => {
            let reassigneeFindFormEvent: ReassignFindFormReassignEvent = payload.payload.event;
            this.reassignCh(reassigneeFindFormEvent);
        })

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_CHANGED", () => {
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_SAVE", () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_PROCESS", () => {
            this.process(true);
        })

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.navigateWithReload(this.router.url);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        const approvalsGrid = this.chApprovalsDataGrid();
        const loginIdGrid = this.loginIdDataGrid();

        if (approvalsGrid) {
            this.chApprovalsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.chApprovalsGridContainer, this.chApprovalsGridGenericName, approvalsGrid.getGridInstance());
        }
        if (loginIdGrid) {
            this.loginIdGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdGridContainer, this.loginIdGridGenericName, loginIdGrid.getGridInstance());
        }
        this.loadData();

        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain,  'LANGUAGE_READY', ()=> {
                this.chApprovalsGridConfig = this.getApprovalsGridConfig();
            } );
        } else {
            this.chApprovalsGridConfig = this.getApprovalsGridConfig();
        }
        this.setInstructionsMemoEditorConfig();
        this.setInstructionsMemoForModalEditorConfig();
    }

    loadData (): void {
        this.chData = this.domain.getChData();
        this.chRecord = this.chData.chRecord;
        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject.chType : this.domain.getChType();
        this.chTypeObject = this.chData.chTypeObject? this.chData.chTypeObject : this.domain.getChTypeObject();

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        if ( ( this.chRecord && this.chRecord.chsn ) || this.domain.getIsStateFromChUIConfig() == true ) {
            this.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         self.warningMessage = self.lang().SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChAppr' ).modal( 'show' );
        //     }
        // }
    }

    activate (): void {
        super.activate();
        this.initAttachmentBars();
        this.apprUserName.set(this.userData.loginId);

        if ( this.chRecord ) {
            this.loadCHApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.chRecord.attachGrpAppr;
            this.setHeaderInfo(this.chRecord);
            this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#warningMessChAppr');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                            showModal('#warningMessChAppr');
                        }
                    } else {
                        this.subscribeRecordLockUpdate(this.chRecord);
                    }
                }
            });
        }
        this.addApprovalGrp.set(false);
        if ( !isNullOrEmpty(this.chRecord) ) {
            this.allowAccess();
            if ( this.chRecord.approvalMtsn ) {
                this.loadCommentMemoText();
            }
            if (!this.getIsStatusViewOnly()) {
                super.lockChRecord( this.chRecord.chsn );
            }
        }
        this.getApprRejectReasons();
    }

    initAttachmentBars (): void {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CH",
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
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentsAttachSettings );
        this.setupAttachBars( this.updatecommentsAttachSettings );
    }

    getApprRejectReasons(): void {
        let params = {
            "apprRejectQuery": {
                "apprRejectReason": null,
                "apprRejectDesc": null,
                "appliesToCa": null,
                "appliesToCh": 'T',
                "appliesToDm": null,
                "appliesToNc": null
            },
            "rStatus": "A",
            "businessUnit": this.userData.businessUnit
        };
        this.chApprovalsService.getApprRejectList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#warningMessChAppr');
            } else {
                this.apprRejectReasons = data.apprRejectList;
                for (let reason of this.apprRejectReasons) {
                    if (reason.apprRejectDesc) {
                        reason.apprRejectText = `${reason.apprRejectReason} - ${reason.apprRejectDesc}`;
                    } else {
                        reason.apprRejectText = reason.apprRejectReason;
                    }
                }
                this.apprRejectReasons.sort((first, second) => {
                    return first.apprRejectText.localeCompare(second.apprRejectText);
                });
            }
        });
    }

    allowAccess(): void {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        let accessType: string = lodash.get(this, "userData.menuAccessMap.CHtsApprovals503.accessType", "")
        if (!this.userData.menuAccessMap.CHtsApprovals503) {
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED_CH_WA');
            this.navigate(['error'], { "data": this.warningMessage} );
        } else if (accessType == "E") {
            this.setIsStatusViewOnly(false);
        } else if (accessType == "V") {
            this.setIsStatusViewOnly(true);
        }
        if ((this.chRecord.chStatus != "WA") || (this.chData.recordAlreadyLocked)) {
            this.setIsStatusViewOnly(true);
        }
    }

    setIsStatusViewOnly ( disabled: boolean ): void {
        this.isStatusViewOnly.set(disabled);
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly()) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly (): boolean {
        return this.isStatusViewOnly();
    }

    getApprovalsGridConfig (): TipGridConfig<ChAppr> {
        let gridConfig: TipGridConfig<ChAppr> = GridComponent.getGridDefaultConfig(this.chApprovalsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chApprovalsService.getApprovalsGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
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
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            const approvalsGrid = this.chApprovalsDataGrid();
            if (approvalsGrid) {
                let dataGrid: dxDataGrid = approvalsGrid.getGridInstance();
                if ( !isObjectNullOrEmpty(dataGrid) ) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if ( lodash.size(keys) == 0 ) {
                        dataGrid.selectRowsByIndexes([0]);
                        this.chRowData = dataGrid.getSelectedRowsData()[0];
                        this.selectedRowData = this.chRowData;
                    }
                }
            }

            if ( !isObjectNullOrEmpty(this.chApprovalsGridData()) ) {
                if ( lodash.size(this.chApprovalsGridData()) > 0 && this.chRecord.chStatus == "WA" ) {
                    let canAutoProcess: boolean = lodash.get(this, "stateParams.canAutoProcess", false);
                    this.process(canAutoProcess);
                }
            }
        };
        gridConfig['forceIsoDateParsing'] = false;
        gridConfig.onRowPrepared = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }
            $(e.rowElement).addClass( 'myRow' ).data( 'keyValue', e.key );
        };
        gridConfig.rowDragging = {
            allowReordering: this.chPwAdmin.alwApprGroupAdd == "T" && !this.chData.recordAlreadyLocked,
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    handleApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex:number = this.chApprovalsGridData().indexOf(visibleRows[e.toIndex].data);
        const draggingIndex: number = this.chApprovalsGridData().indexOf(e.itemData);
        const draggingRowKey = this.chApprovalsGridData()[draggingIndex];
        const targetRowKey = this.chApprovalsGridData()[targetIndex];
        if (draggingRowKey.revision == this.currentRevision() && targetRowKey.revision == this.currentRevision()) {
            let draggingSequence: number = draggingRowKey.asmntOrder;
            let targetSequence: number = targetRowKey.asmntOrder;
            let draggingDirection: number = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo: ChAppr = lodash.cloneDeep( targetRowKey );
            const updatedData = this.chApprovalsGridData();
            updatedData.forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            updatedData[targetIndex].asmntOrder += draggingDirection;
            updatedData[draggingIndex].asmntOrder = moveTo.asmntOrder;
            updatedData.splice(draggingIndex, 1);
            updatedData.splice(targetIndex, 0, draggingRowKey);
            this.chApprovalsGridData.set(updatedData);
            const approvalsGrid = this.chApprovalsDataGrid();
            if (approvalsGrid) {
                approvalsGrid.getGridInstance().refresh();
                approvalsGrid.getGridInstance().repaint();
            }
            this.sortApprovals();
        }
    }

    loadCHApprovalsGrid (): void {
        let param: ChApprovalsListRequestDTO = {
            "chsn":         this.chData.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.chApprovalsService.getCHApprovalsData( param ).subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.navigate(['error'], { "data": data.message } );
                } else {
                    this.chApprovalsGridData.set(data.approvalsResponseDTO);
                    this.getCurruntRevision( this.chApprovalsGridData() );
                    this.domain.setProcessEnabled(!this.isStatusViewOnly() && this.checkAllApproved());
                }
            } );
    }

    getCurruntRevision ( data: ChAppr[] ): void {
        let revisions: string[] = [];
        for ( let i = 0; i < data.length; i++ ) {
            revisions.push( data[i].revision );
        }
        revisions.sort();
        let result: string = revisions[revisions.length - 1];
        this.currentRevision.set(result);
    }

    loadCommentMemoText (): void {
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            this.chApprovalsService.getMemoText( descriptionMemoReqDto ).subscribe( data => {
                    this.descriptionText.set(data.text);
                } );
        } else {
            this.descriptionText.set('');
        }
    }

    addMemoText (): void {
        this.updatecommentsAttachSettings.attachmentGrp = this.chRecord.attachGrpAppr;
        this.previousAttachmentGrp.set(this.chRecord.attachGrpAppr);
        showModal('#approvalCommentsModel')
    }

    saveComments (): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            let coRecordParams: ChIdentification = lodash.cloneDeep( this.chRecord );
            coRecordParams.chDateCreat = coRecordParams.chDateCreat ? dateToFrmtDate( coRecordParams.chDateCreat ) : null;
            coRecordParams.chDateReq = coRecordParams.chDateReq ? dateToFrmtDate( coRecordParams.chDateReq ) : null;
            let descriptionMemoReqDto: CHApprovalCommentsRequestDTO = {
                "chsn":                this.chRecord.chsn,
                "approvalDescription": this.descriptionText(),
                "approvalMtsn":        this.chRecord.approvalMtsn,
                "businessUnit":        this.userData.businessUnit,
                "chRecord":            coRecordParams
            };
            this.chApprovalsService.updateApprovalComment( descriptionMemoReqDto ).subscribe( data => {
                    this.chRecord = data.chRecord;
                    this.domain.chData.chRecord = this.chRecord;
                    hideModal('#approvalCommentsModel');
                    this.updateDmWhereUsedList();
                } );
        });
    }

    cancelComments (): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents);
    }

    clearComments(): void {
        // NOTE: placeholder method for testing purpose. used in html but it could be replaced by cancelComments()
    }

    addRequirement (): void {
        this.addApprovalGrp.set(true);
        this.domain.thisContext = this;
        this.domain.reassignFindFormSettings = {
            fromModule: "CH_APPROVALS",
            parentType: this.chTypeObject,
            showCCLoginFld: this.domain.getPwadmin().allowReassignEmailCc == 'T'
        }
        this.domain.reassignFindFormComponent.loadComponent().then(reassignFindForm => {
            reassignFindForm.showPersonApprovalFindForm(false);
        })
    }

    saveCommentAttachments ( attachmentGrp: number ): void {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.chRecord.attachGrpAppr = attachmentGrp;
    }

    process ( canAutoProcess: boolean ): void {
        if (canAutoProcess && this.checkAllApproved()) {
            this.processToNextChStatus();
        }
    }

    processToNextChStatus (): void {
        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.chApprovalsService.getNextStatusAssignTo( params ).subscribe( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                showModal('#warningMessChAppr');
            } else {
                if ( !isNullOrEmptyZeroAsNotNull(data.approvalGroup) ) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if ( this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase() ) {
                        this.chRecord.chWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    } else {
                        let params: ApprovalGroupRequestDTO = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.chApprovalsService.getApprovalData( params ).subscribe( result => {
                                if ( result.message ) {
                                    this.warningMessage = this.lang()[result.message];
                                    showModal('#warningMessChAppr');
                                } else {
                                    this.loginIdGridData.set(result.loginIdList);
                                    if ( this.loginIdGridData() && this.loginIdGridData().length > 0 ) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus.set(true);
                                        showModal('#loginIdModal');
                                    } else {
                                        this.chRecord.chWhoResp = result.approvalGroup;
                                        this.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    this.processToNextStatus();
                }
            }
        } );
    }

    processToNextStatus (): void {
        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "chWhoResp":    this.chRecord.chWhoResp
        };
        this.chApprovalsService.processToNextChStatus( params ).subscribe( data =>{
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.warningMessage = this.getVariMessage('COULD_NOT_MOVE_TO_NEXT_CH_STATUS');
                    showModal('#warningMessChAppr');
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.warningMessage = this.getVariMessage('IP_MOD_LINK_CAN_NOT_BE_COMPLETED');
                        showModal('#warningMessChAppr');
                    }
                    let reqParams: ChRecordGetRequestDTO = {
                        "chnumber":       this.chRecord.chnumber,
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "chsn":           this.chRecord.chsn,
                        "securityGroups": this.userData.securityGroups
                    };
                    this.chApprovalsService.getChRecord( reqParams ).subscribe( chData => {
                            if ( chData.message ) {
                                this.warningMessage = this.getVariMessage(chData.message);
                                showModal('#warningMessChAppr');
                            } else {
                                this.domain.setChData( chData );
                                this.chRecord = chData.chRecord;
                                this.setHeaderInfo(this.chRecord);
                                // this.eraseRedBorders();
                                // Based on CH status change the state
                                this.changeState();
                            }
                        } );
                }
            } );
    }

    changeState (): void {
        if ( this.chRecord.chStatus == 'WA' ) {
            super.navigateToPage( 'chapprovals' );
        } else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS') {
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyClsPop == 'T' && this.chTypeObject.typeClsPopup == 83 && this.chRecord.chStatus == 'WCL') : false;
            super.navigateToPage( 'chclosure' , { "autoDisplayPopup83": isAutoDisplayPopup83 });
        } else if ( this.chRecord.chStatus == 'WCA' ) {
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyCaPop == 'T' && this.chTypeObject.typeCaPopup == 83) : false;
            super.navigateToPage( 'chcausecorrectiveaction' , { "autoDisplayPopup83": isAutoDisplayPopup83 });
        }
    }

    createCHApprovalGroup ( newWhoResp: string, approvalGroup: string): void {
        this.incrementOrd();
        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
            "asmntOrder":                 this.nextOrder,
            "isCreateApprovalGroup":      true,
            "markNoNaAppr":               this.chApprovalsGridData() && this.chApprovalsGridData().length > 0 ? "F" : "T"
        };
        this.chApprovalsService.createOrUpdateChApproval(params).subscribe( data => {
            let message: string = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.getVariMessage(message);
                }
                showModal('#warningMessChAppr');
            } else {
                hideModal('#findAssigneeModel');
                this.chData.chRecord = data.chRecord;
                this.setHeaderInfo( this.chData.chRecord );
                super.navigateToPage( 'chapprovals', {}, true )
            }
        } );
    }

    incrementOrd (): void {
        let orders: number[] = [];
        for ( var i = 0; i < this.chApprovalsGridData().length; i++ ) {
            orders.push( this.chApprovalsGridData()[i].asmntOrder );
        }
        orders.sort();
        let lastOrder: number = orders.slice( -1 ).pop();
        this.nextOrder = lastOrder + 1;
    }

    sortApprovals (): void {
        let sortApprovalsReqDto: ChSortApprovalRequestDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "chApprList":   this.chApprovalsGridData()
        };
        this.chApprovalsService.sortApprovals( sortApprovalsReqDto ).subscribe( () => {
                this.loadCHApprovalsGrid();
            }
        );
    }

    markNotApplicable ( markedTrue?: boolean, approvalGroup?: string ): void {
        if ( !markedTrue ) {
            this.infoMessage.set(this.getVariMessage("MARK_NOT_APPLICABLE_WARN").replace("%1%", this.selectedRowData.presp));
            showModal('#infoMess');
        } else {
            let params: ChProcessToNextStatusRequestDTO = {
                "chsn":           this.chRecord.chsn,
                "chType":         this.chTypeObject.chType,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "chWhoResp":      this.userData.loginId,
                "approvalStatus": "N/A",
                "chApprPk":       this.selectedRowData.chApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.chApprovalsGridData() && this.chApprovalsGridData().length > 0 ? "F" : "T",
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.chApprovalsService.createOrUpdateChApproval( params ).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.chRecord.chWhoResp, "N/A");
                        } else {
                            this.warningMessage = data.message;
                            showModal('#warningMessChAppr');
                        }
                    } else {
                        this.chData.chRecord = data.chRecord;
                        super.setHeaderInfo( this.chData.chRecord );
                        super.navigateToPage( 'chapprovals', { 'canAutoProcess': true }, true );
                        hideModal('#findAssigneeModel');
                    }
                } );
        }
    }

    markAsApprove ( clickedYes?: boolean, approvalGroup?: string ): void {
        if ( !clickedYes ) {
            if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
                this.warningMessage = "This approval has already been marked.";
                showModal('#warningMessChAppr');
            } else {
                this.apprModelClear();
                let params: ValidateApprovedGrpRequestDTO = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "CH"
                };
                this.chApprovalsService.validateApprovedGrp( params ).subscribe( data => {
                        // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            showModal('#warningMessChAppr');
                        } else {
                            if ( data.isValid == true ) {
                                this.markAsApprovalMsg.set(this.getVariMessage("MARK_LINE_AS_APPROVED").replace("%1%", this.selectedRowData.presp));
                                showModal('#markAsApproval');
                            } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                                window.localStorage.setItem('moduleSn', this.chRecord.chsn.toString());
                                window.localStorage.setItem('chType', this.chTypeObject.chType);
                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                window.localStorage.setItem('chWhoResp', this.apprUserName() ? this.apprUserName() : this.userData.loginId);
                                window.localStorage.setItem('approvalStatus', "ACC");
                                window.localStorage.setItem('chApprPk', this.selectedRowData.chApprPk.toString());
                                window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder.toString());
                                window.localStorage.setItem('revision', this.selectedRowData.revision);
                                window.localStorage.setItem('markNoNaAppr', this.chApprovalsGridData() && this.chApprovalsGridData().length > 0 ? "F" : "T");
                                window.localStorage.setItem('isInsert', 'false');
                                window.localStorage.setItem('moduleName', 'CH');
                                window.localStorage.setItem('userChanged', 'true');

                                window.open("../saml/login", '_blank');
                                showModal('#newuserDetectMessage');
                            } else {
                                showModal('#changeApprovalModel');
                            }
                        }
                    } );
            }
        } else {
            let params: ChProcessToNextStatusRequestDTO = {
                "chsn":           this.chRecord.chsn,
                "chType":         this.chTypeObject.chType,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "chWhoResp":      this.apprUserName() ? this.apprUserName() : this.userData.loginId,
                "approvalStatus": "ACC",
                "chApprPk":       this.selectedRowData.chApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.chApprovalsGridData() && this.chApprovalsGridData().length > 0 ? "F" : "T",
                "apprGroup":      approvalGroup ? approvalGroup : ""
            };
            this.chApprovalsService.createOrUpdateChApproval( params ).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.chRecord.chWhoResp, "ACC");
                        } else {
                            this.warningMessage = data.message;
                            showModal('#warningMessChAppr');
                        }
                    } else {
                        this.apprModelClear();
                        this.chData.chRecord = data.chRecord;
                        super.setHeaderInfo( this.chData.chRecord );
                        super.navigateToPage( 'chapprovals', { 'canAutoProcess': true }, true );
                    }
                } );
        }
    }

    markAsReject( clickedYes?: boolean, approvalGroup?: string ): void {
        if ( !clickedYes ) {
            if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
                this.warningMessage = this.getVariMessage('APPROVAL_HAS_ALREADY_BEEN_MARKED');
                showModal('#warningMessChAppr');
            } else {
                this.apprModelClear();
                let params: ValidateApprovedGrpRequestDTO = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "CH"
                };
                this.chApprovalsService.validateApprovedGrp( params ).subscribe( data => {
                        // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            showModal('#warningMessChAppr');
                        } else {
                            if ( data.isValid == true ) {
                                this.markAsApprovalMsg.set(this.getVariMessage('DO_YOU_WANT_TO_MARK_AS_REJECT_THE_LINE_ASSIGNED_TO').replace( "%1%", this.selectedRowData.presp ));
                                showModal('#markAsReject');
                            } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                                window.localStorage.setItem('moduleSn', this.chRecord.chsn.toString());
                                window.localStorage.setItem('chType', this.chTypeObject.chType);
                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                window.localStorage.setItem('chWhoResp', this.apprUserName() ? this.apprUserName() : this.userData.loginId);
                                window.localStorage.setItem('approvalStatus', "REJ");
                                window.localStorage.setItem('chApprPk', this.selectedRowData.chApprPk.toString());
                                window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder.toString());
                                window.localStorage.setItem('revision', this.selectedRowData.revision);
                                window.localStorage.setItem('markNoNaAppr', this.chApprovalsGridData() && this.chApprovalsGridData().length > 0 ? "F" : "T");
                                window.localStorage.setItem('isInsert', 'false');
                                window.localStorage.setItem('moduleName', 'CH');
                                window.localStorage.setItem('userChanged', 'true');

                                window.open("../saml/login", '_blank');
                                showModal('#newuserDetectMessage');
                            } else {
                                showModal('#changeRejectModel');
                            }
                        }
                    } );
            }
        } else {
            this.yesMarkAsReject(approvalGroup);
        }
    }

    requestApprReject(): void {
        this.apprRejectReason = null;
        this.apprRejectComment = "";
        this.apprRejectReasonConfirmed = false;
        this.apprRejectCommentConfirmed = false;
        this.reqApprRejectReason = this.chTypeObject.chTypeExt?.reqApprRejectReason == 'P';
        this.reqApprRejectComment = this.chTypeObject.chTypeExt?.reqApprRejectComment == 'P';
        showModal('#apprRejectReason');
    }

    stripTagsAndWhitespace(html: string): string {
        if (!html) return '';
        let tmp = document.createElement('DIV');
        tmp.innerHTML = html;
        let text = tmp.textContent || tmp.innerText || '';
        return text.trim();
    }

    apprReject(): void {
        if (this.chTypeObject.chTypeExt?.reqApprRejectReason == 'P' && !this.apprRejectReason) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_REASON_BEFORE_CONTINUING');
            showModal('#warningMessChAppr');
            this.apprRejectReasonConfirmed = false;
            this.apprRejectCommentConfirmed = false;
            return;
        }
        if (this.chTypeObject.chTypeExt?.reqApprRejectComment == 'P' && !this.stripTagsAndWhitespace(this.apprRejectComment)) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_COMMENT_BEFORE_CONTINUING');
            showModal('#warningMessChAppr');
            this.apprRejectReasonConfirmed = false;
            this.apprRejectCommentConfirmed = false;
            return;
        }
        if (!this.apprRejectReasonConfirmed) {
            if (this.chTypeObject.chTypeExt?.reqApprRejectReason == 'M' && !this.apprRejectReason) {
                this.warningMessage = this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_REASON_DO_YOU_WISH_TO_CONTINUE');
                showModal('#warningMessChAppr');
                // Wait for user confirmation via modal button, which will call apprReject() again
                this.apprRejectReasonConfirmed = true;
                return;
            }
        }
        if (!this.apprRejectCommentConfirmed) {
            if (this.chTypeObject.chTypeExt?.reqApprRejectComment == 'M' && !this.stripTagsAndWhitespace(this.apprRejectComment)) {
                this.warningMessage = this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_COMMENT_DO_YOU_WISH_TO_CONTINUE');
                showModal('#warningMessChAppr');
                // Wait for user confirmation via modal button, which will call apprReject() again
                this.apprRejectCommentConfirmed = true;
                return;
            }
        }
        hideModal('#apprRejectReason');
        // Append rejection comment to approval comments display and save
        if (this.apprRejectComment) {
            // Ensure descriptionText is initialized (not undefined)
            if (!this.descriptionText()) {
                this.descriptionText.set(this.apprRejectComment);
            } else if (this.descriptionText().trim() === '') {
                this.descriptionText.set(this.apprRejectComment);
            } else {
                this.descriptionText.set(this.descriptionText() + '<br>' + this.apprRejectComment);
            }
        }
        let coRecordParams = lodash.cloneDeep(this.chRecord);
        coRecordParams.chDateCreat = coRecordParams.chDateCreat ? dateToFrmtDate(coRecordParams.chDateCreat) : null;
        coRecordParams.chDateReq = coRecordParams.chDateReq ? dateToFrmtDate(coRecordParams.chDateReq) : null;
        let descriptionMemoReqDto: CHApprovalCommentsRequestDTO = {
            "chsn":                this.chRecord.chsn,
            "approvalDescription": this.descriptionText(),
            "approvalMtsn":        this.chRecord.approvalMtsn,
            "businessUnit":        this.userData.businessUnit,
            "chRecord":            coRecordParams
        };
        this.chApprovalsService.updateApprovalComment(descriptionMemoReqDto).subscribe(data => {
            this.chRecord = data.chRecord;
            this.domain.chData.chRecord = this.chRecord;
            this.yesMarkAsReject();
        });
    }

    yesMarkAsReject(approvalGroup?: string): void {
        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":           this.chRecord.chsn,
            "chType":         this.chTypeObject.chType,
            "businessUnit":   this.userData.businessUnit,
            "groupId":        this.selectedRowData.presp,
                "chWhoResp":      this.apprUserName() ? this.apprUserName() : this.userData.loginId,
            "approvalStatus": "REJ",
            "chApprPk":       this.selectedRowData.chApprPk,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "revision":       this.selectedRowData.revision,
            "markNoNaAppr":   this.chApprovalsGridData() && this.chApprovalsGridData().length > 0 ? "F" : "T",
            "apprGroup":      approvalGroup ? approvalGroup : "",
            "apprRejectReason": this.apprRejectReason || null,
            "apprRejectComment": this.apprRejectComment || null
        };
        this.chApprovalsService.createOrUpdateChApproval( params ).subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                        this.getApprovalData(data.chRecord.chWhoResp, "REJ");
                    } else {
                        this.warningMessage = data.message;
                        showModal('#warningMessChAppr');
                    }
                } else {
                    this.apprModelClear();
                    this.chData.chRecord = data.chRecord;
                    super.setHeaderInfo( this.chData.chRecord );
                    super.navigateToPage( 'chapprovals', {}, true );
                }
            } );
    }

    getApprovalData(chWhoResp: string, status: string): void {
        let params: ApprovalGroupRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "approvalGroup": chWhoResp
        };
        this.chApprovalsService.getApprovalData( params ).subscribe( appData =>  {
                if ( appData.message ) {
                    this.warningMessage = this.getVariMessage(appData.message);
                    showModal('#warningMessNcAppr');
                } else {
                    this.loginIdGridData.set(appData.loginIdList);
                    if ( this.loginIdGridData() && lodash.size(this.loginIdGridData()) > 0 ) {
                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                        if (status === "ACC") {
                            showModal('#forceLoginIdModal');
                        } else if (status === "REJ") {
                            showModal('#forceLoginIdModalRej');
                        } else if (status === "N/A") {
                            showModal('#forceLoginIdModalNa');
                        }
                    } else {
                        if (status === "ACC") {
                            this.markAsApprove(true, chWhoResp);
                        } else if (status === "REJ") {
                            this.markAsReject(true, chWhoResp);
                        } else if (status === "N/A") {
                            this.markNotApplicable(true, chWhoResp);
                        }
                    }
                }
            } );
    }

    getLoginIdGridConfig (): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig: TipGridConfig<GApprGroupsToLoginRel> = GridComponent.getGridDefaultConfig(this.loginIdGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chApprovalsService.getLoginIdGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            const loginIdGrid = this.loginIdDataGrid();
            if (loginIdGrid) {
                let dataGrid: dxDataGrid = loginIdGrid.getGridInstance();
                if ( !isObjectNullOrEmpty(dataGrid) ) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if ( lodash.size(keys) == 0 ) {
                        dataGrid.selectRowsByIndexes( [0] );
                        this.setData( dataGrid.getSelectedRowsData()[0] );
                    } else {
                        this.setData( dataGrid.getSelectedRowsData() );
                    }
                }
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData ( data: any ): void {
        if ( !isObjectNullOrEmpty(data) ) {
            this.assignToTemp.set(data.loginid);
        }
    }

    loginIdModalClickOk (): void {
        this.chRecord.chWhoResp = this.assignToTemp();
        hideModal('#loginIdModal');
        if (this.doProcessToNextStatus()) {
            this.processToNextStatus();
        } else {
            super.setHeaderInfo( this.chRecord );
            //this.domain.isChUpdating = true;
            let reassignParams: ReassignParams = {
                newWhoResp: this.chRecord.chWhoResp
            }
            super.reassignCh( reassignParams );
        }
    }

    loginIdModalClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockCh(this.chRecord.chsn);
        hideModal('#loginIdModal');
    }

    forceLoginIdModalClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockCh(this.chRecord.chsn);
        hideModal('#forceLoginIdModal');
    }

    forceLoginIdModalClickOk(): void {
        hideModal('#forceLoginIdModal');
        this.markAsApprove(true, this.assignToTemp());
    }

    forceLoginIdModalRejClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockCh(this.chRecord.chsn);
        hideModal('#forceLoginIdModalRej');
    }

    forceLoginIdModalRejClickOk(): void {
        hideModal('#forceLoginIdModalRej');
        this.markAsReject(true, this.assignToTemp());
    }

    forceLoginIdModalNaClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockCh(this.chRecord.chsn);
        hideModal('#forceLoginIdModalNa');
    }

    forceLoginIdModalNaClickOk(): void {
        hideModal('#forceLoginIdModalNa');
        this.markNotApplicable(true, this.assignToTemp());
    }

    changeAppr (): void {
        if ( !this.apprUserName() && !this.apprPassword() ) {
            this.warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING");
            showModal('#warningMessChAppr');
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.apprUserName(),
                "passwd":             this.apprPassword(),
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "CH"
            };
            this.chApprovalsService.validateApprovedGrp( params ).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
                        hideModal('#changeApprovalModel');
                        this.warningMessage = data.message;
                        showModal('#warningMessChAppr');
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            hideModal('#changeApprovalModel');
                            this.markAsApprovalMsg.set(this.getVariMessage("MARK_LINE_AS_APPROVED").replace("%1%", this.selectedRowData.presp));
                            showModal('#markAsApproval');
                        } else {
                            this.warningMessage = this.getVariMessage('PLEASE_ENTER_VALID_LOGINID_PASS_COMBINATION');
                            showModal('#warningMessChAppr');
                            this.apprModelClear();
                            showModal('#changeApprovalModel');
                        }
                    }
                }
            );
        }
    }

    changeRej (): void {
        if ( !this.apprUserName() && !this.apprPassword() ) {
            this.warningMessage = this.getVariMessage('ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING');
            showModal('#warningMessChAppr');
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.apprUserName(),
                "passwd":             this.apprPassword(),
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC"
            };
            this.chApprovalsService.validateApprovedGrp( params ).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
                        hideModal("#changeRejectModel");
                        this.warningMessage = data.message;
                        showModal('#warningMessChAppr');
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            hideModal('#changeRejectModel');
                            this.markAsApprovalMsg.set(this.getVariMessage('DO_YOU_WANT_TO_MARK_AS_REJECT_THE_LINE_ASSIGNED_TO').replace( "%1%", this.selectedRowData.presp ));
                            showModal('#markAsReject');
                        } else {
                            this.apprModelClear();
                            showModal('#changeRejectModel');
                        }
                    }
                }
            );
        }
    }

    apprModelClear (): void {
        this.apprUserName.set(null);
        this.apprPassword.set(null);
    }

    clickOkWarnModal (): void {
        hideModal('#warningMessChAppr');
        if ( this.warningMessage == this.getVariMessage('SAVE_IDENTIFICATION_FIRST') ) {
            super.navigateToPage( 'chidentification' );
        }
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo ): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout: boolean = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                // this.saveData();
                if ( ( !transitionInfo.goingToState.includes( "/app/complainthandling" ) || transitionInfo.goingToState.includes( "/app/complainthandling/chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                    super.unlockCh( this.chRecord.chsn );
                    doLogout = false;
                }
                //this.domain.lockedByOther = false;
                break;
            case "tip:download":
                if ( this.commentsAttachSettings.viewingDoc || this.updatecommentsAttachSettings.viewingDoc ) {
                    this.commentsAttachSettings.viewingDoc = false;
                    this.updatecommentsAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.chRecord && this.chRecord.chsn > 0 ) {
                    super.unlockCh( this.chRecord.chsn );
                }
                doLogout = false;
                break;
        }
        return true;
    }

    getDefaultContacts (): void {
        if ( this.chRecord && !isNullOrEmpty(this.chRecord.chSupplier)) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     isNullOrEmpty(this.chRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.complaintHandlingService.getSupplierDefaultContacts( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage('VIEW_PERSON_APPR_GRP');
                    showModal('#warningMessChAppr');
                } else {
                    this.domain.defaultContacts = [];
                    if ( lodash.size(data.contactList) > 0 ) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if ( !isNullOrEmpty(data.contactList[1]) ) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    saveData (): void {
        this.checkFromState();
    }

    checkFromState (): void {
        if ( this.siState == "/app/sourceinspection/sourcenccriteriaselect" ) {
            this.navigate(['/app/sourceinspection/sourceresults']);
        } else if ( this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate" ) {
            this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate']);
        } else if (this.siState == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult") {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectresult']);
        }
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDownComponent
            .loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    drilldownApprovedBy(index: number): void {
        let datagrid: dxDataGrid  = getGridInstance(this.chApprovalsGridContainer);

        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.lang().APPROVED_BY, {
                    drilldownType:  INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.approvedby,
                    businessUnit: data.businessUnit
                });
            });
        }

    }

    setInstructionsMemoEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'descriptionText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        const memoComponent = this.instructionsMemoComponent();
        if (memoComponent) {
            setHtmlConfigToComponent(memoComponent, editorConfig);
        }
    }

    setInstructionsMemoForModalEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = false;
        editorConfig.bindingOptions = {
            "value":    'descriptionText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        const memoForModalComponent = this.instructionsMemoForModalComponent();
        if (memoForModalComponent) {
            setHtmlConfigToComponent(memoForModalComponent, editorConfig);
        }
    }

    checkAllApproved(): boolean {
        return this.chApprovalsGridData().every(record =>
            !(record.revision == this.chRecord.chRev && isNullOrEmpty(record.datetimeAppr)));
    }

    updateDmWhereUsedList(): void {
        const commentsAttachment = this.commentsAttachmentFormModalComponent();
        if (commentsAttachment) {
            const settings = commentsAttachment.settings();
            this.updatecommentsAttachSettings = {
                ...settings,
                prevAttachGrp: this.previousAttachmentGrp(),
                attachmentGrp: this.chRecord.attachGrpAppr,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                    null, "Approval Comments", this.chRecord.chsn)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.updatecommentsAttachSettings],
                commentsAttachment.attachmentService,
                commentsAttachment.lang()
            );
        }
    }


}

export { ChApprovalsComponent as ChApprovals };
