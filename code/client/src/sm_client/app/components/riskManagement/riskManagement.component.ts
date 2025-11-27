import { Router, RouterModule } from '@angular/router';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { RskType } from "src/sm_client/app/common/dataservice/domain/rskType.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ExtendedRskRecord, RiskManagementDomain, RskData } from "./riskManagement.domian";
import { RiskManagementService } from "./riskManagement.svc";
import { RiskManagementCommonController } from "./riskManagementCommon.controller";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { RskRecord } from "src/sm_client/app/common/dataservice/domain/rskRecord.model";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { RskTypeRptTypeRel } from "src/sm_client/app/common/dataservice/domain/rskTypeRptTypeRel.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { RskProcessReport } from "src/sm_client/app/common/dataservice/domain/rskProcessReport.model";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { RskReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskReportRequestDTO.model";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../utils/dxUtils/dxHtmlUtils";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { RskProcessStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskProcessStatusRequestDTO.model";
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { RskTypeHist } from "src/sm_client/app/common/dataservice/domain/rskTypeHist.model";
import { ReassignRskRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignRskRequestDTO.model";
import { RskSubscriptionComponent } from "./rskSubscription/rsk-subscription.component";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";
import { getCustomerName, populateCustomerName } from "../../utils/customerUtils";

type ProcessReportOption = {
    reportType?: any;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
    businessUnit?: string;
}
@Component({
    selector: 'risk-management',
    templateUrl: './riskManagement.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAuditTrailComponent,
        TipAttachmentBarComponent,
        GridComponent,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent
    ]
})
export class RiskManagementComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    thisContext: any;
    rskTypeListGridContainer : GRID_CONTAINERS_GENERIC_NAMES;
    rskTypeListConfigGenericName : GRID_CONTAINERS_GENERIC_NAMES;
    rskTypeListGridConfig: TipGridConfig<RskType>;
    @ViewChild('rskTypeGrid') rskTypeGrid: GridComponent;
    rskTypeListGridHelper: GridHelper;
    rskTypeListGridData: RskType[];
    rskTypeSelect: RskType;
    lastRowCLickedId: number;
    clickTimer: any;
    processReport: ProcessReportOption;
    reportTypeList: string[];
    reportTypeDisable: boolean;
    printRelAttachDisable: boolean;
    taskPlanningDisable: boolean;
    rskTypeToRskProcessReportList: RskTypeRptTypeRel[];
    rskProcessReportTypeList: RskProcessReport[];
    rskProcessReport: RskProcessReport;
    documentReversalRskStatus: string;
    documentReversalComment: string;
    documentReversalAskComments: boolean;
    nextTaskAfterApprovalGroupFindFormClickOk: string;
    reassignFindFormSettings: { 
        fromModule?: string,
        showCCLoginFld?: boolean,
        parentType?: any,
    } = {};
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild('documentReversalCommentsContainer') documentReversalCommentsContainer: DxHtmlEditorComponent;
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    rskSubscriptionComponent = new LazyLoadedChildHelper<RskSubscriptionComponent>();
    @ViewChild(RskSubscriptionComponent) set cmSubscriptionComponentInit(element: RskSubscriptionComponent) {
        this.rskSubscriptionComponent.componentSetter(element);
    }
    constructor(public domain: RiskManagementDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public riskManagementService: RiskManagementService, router: Router) {
            super('riskmanagement', domain, tipSharedService, notificationService, riskManagementService, router);
            this.domain.setUserData(this.userData);
            this.thisContext = this;
        }

    ngOnInit(): void {
        super.onInit();
        this.getRskAuxiliaryData();
        if (this.domain.rskData && this.domain.rskData.rskType) {
            this.getPotentialAreasOfImpactList();
        }
        this.subscribeForRecordLockNotification();
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createRskApprovalGroup method called in this class
        this.rskTypeToRskProcessReportList = null;
        this.rskProcessReportTypeList = null;
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.rskTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_RSK_TYPE_LIST_GRID_CONTAINER;
        this.rskTypeListConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.SELECT_RSK_TYPE_LIST_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.updateTaskPlanData();
        });

        this.subscribeToEventQueueService(this.domain, "PROCESS_TO_NEXT_STATUS", () => {
            this.processToNextStatus();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.rskTypeListGridHelper = new GridHelper(this.angularDataService, this.rskTypeListGridContainer, this.rskTypeListConfigGenericName, this.rskTypeGrid.getGridInstance());
        this.rskTypeListGridConfig = this.getRskTypeListGrid();
        this.setEditorConfigDocRev();
    }

    showRskAuditTrails(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("RSK", this.domain.headerInfo.rsksn, this.domain.headerInfo.businessUnit)
            })
    }

    allowPrev(): boolean {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentRskRecordIndex > 0 );
    }

    allowNext(): boolean {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentRskRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    canCreateRskRecord(): boolean {
        return !this.isEditingRecord() && this.domain.userHasEditAccess && lodash.get(this, "domain.rskPwadmin.allowDocumentCreation", "F") == "T";
    }

    canDeleteRskRecord(): boolean {
        return !this.isEditingRecord() && !this.isScreenReadOnly();
    }

    canProcessRskRecord(): boolean {
        return !this.isEditingRecord() &&
            !this.isScreenReadOnly() &&
            (
                (this.domain.currentTab == "rskProcessing" && this.canProcessRskRecordOnProcessingTab()) ||
                (this.domain.currentTab == "rskApprovals" && this.getRskRecordToRead().rskStatus == "WA") ||
                (this.domain.currentTab == "rskClosure" && this.canProcessRskRecordOnClosureTab())
            );
    }

    canProcessRskRecordOnProcessingTab(): boolean {
        return (this.getRskRecordToRead().rskStatus == "NEW" && lodash.get(this, "domain.rskPwadmin.allowProcNew", "F") == "T")
            || (this.getRskRecordToRead().rskStatus == "WP" && lodash.get(this, "domain.rskPwadmin.allowProcWp", "F") == "T");
    }

    canProcessRskRecordOnClosureTab(): boolean {
        return (this.getRskRecordToRead().rskStatus == "WCL" && lodash.get(this, "domain.rskPwadmin.allowProcWcl", "F") == "T");
    }

    saveOrCancelEnabled(): boolean {
        return this.isEditingRecord();
    }

    prevRecord (): void {
        this.navigateRskRecord ( -1 );
    }

    nextRecord (): void {
        this.navigateRskRecord ( 1 );
    }

    firstRecord (): void {
        this.navigateRskRecord ( 0 );
    }

    lastRecord (): void {
        this.navigateRskRecord( this.domain.currentGridResults.length );
    }

    createRskRecord(): void {
        this.riskManagementService.getRskTypesToCreate().subscribe( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.rskTypeListGridData = data.rskTypeList;
            }
        });
        this.showRskTypeModal();
    }

    getRskTypeListGrid (): TipGridConfig<RskType> {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.rskTypeListGridContainer);;
        gridConfig.columns = this.riskManagementService.getRskTypeListGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (self.rskTypeListGridData && self.rskTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( [0] );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.rskTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (( this.clickTimer && this.lastRowCLickedId === e.rowIndex )) {
                    // TODO: Fix hlog usage - $log.info("rowIndex: ", e.rowIndex);
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.rskTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            // TODO: Fix hlog usage - $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter') {
                e.handled = true;
                this.rskTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = this.rskTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.rskTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    rskTypeSelectOKClick (): void {
        if (isNullOrEmpty(this.rskTypeSelect)) {
            return;
        }
        let rskType: RskType = this.rskTypeSelect;
        let rskData: RskData = this.getEmptyRskData();
        this.getNewRskRecord(rskType).then(newRecord => {
            rskData.rskRecord = newRecord;
            rskData.rskType = rskType;
            rskData.isRskViewOnly = false;
            this.setOriginalCurrentRskRecord();
            this.domain.selectedRskListRow = {};
            this.setDomainFlagsForRskCreation();
            this.setRskDataInScreen(rskData);
            this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_RSK);
        });
    }

    getNewRskRecord(rskType: RskType): Promise<RskRecord> {
        let newRskRecord: RskRecord = {
            "revision":       1,
            "rskStatus":      'NEW',
            "whoModified":    '',
            "rskWhoResp":     this.userData.loginId,
            "rskDeptResp":    this.userData.deptResp,
            "rskSupplier":    this.userData.restrictSupplier,
            "siteCode":       this.userData.restrictSupplierSite,
            "businessUnit":   this.userData.businessUnit,
            "rsknumber":      rskType ? rskType.type + '-NEW' : 'RSK-NEW',
            "rskRev":         'A',
            "rskType":        rskType ? rskType.type : null,
            "typeRev":        rskType ? rskType.typeRev : null,
            "customerNumber": this.userData.restrictCustomer
        };

        return new Promise((resolve) => {
            getCustomerName(this.userData.restrictCustomer, this.userData.businessUnit, this.angularDataService)
                .then(customerName => {
                    newRskRecord.customerName = customerName;
                    resolve(newRskRecord);
                })
                .catch(error => {
                    resolve(newRskRecord);
                });
        });
    }

    showRskTypeModal(): void {
        showModal("#rskTypeSelectId");
    }

    hideRskTypeModal(): void {
        hideModal( '#rskTypeSelectId' );
    }

    setDomainFlagsForRskCreation(): void {
        this.domain.setIsRskCreating(true);
        this.domain.setIsRskUpdating(false);
    }

    deleteRskRecord(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord (): void {
        let params = {
            "rsksn":        this.domain.selectedRskListRow.rsksn,
            "businessUnit": this.domain.selectedRskListRow.businessUnit ? this.domain.selectedRskListRow.businessUnit : this.userData.businessUnit,
        };
        this.riskManagementService.deleteRsk(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.originalRskGridData.indexOf(this.domain.selectedRskListRow);
                if (index >= 0) {
                    this.domain.originalRskGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentGridResults.indexOf(this.domain.selectedRskListRow);
                if (visibleIndex >= 0) {
                    this.domain.currentGridResults.splice(visibleIndex, 1);
                }
                if (this.domain.currentGridResults.length) {
                    this.domain.currentRskRecordIndex--;
                    this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentRskRecordIndex]);
                } else {
                    this.domain.currentRskRecordIndex = 0;
                    this.navigate(['/app/riskmanagement/rsklist']);
                }
            }
        });
    }

    saveChanges(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent( this.BROADCAST_MESSAGES.SAVE_RSK );
        });
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.resetEditFlags();
            if (!objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setRskDataInScreen(this.getEmptyRskData());
                this.navigate(['/app/riskmanagement/rsklist']);
            }
        });
    }

    allowPrintReport(): boolean {
        return true;
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            'selectedCurRsk',
            'printRelatedAttachments': false,
            'headerImage':             true,
            'includeTaskPlanning':     true,
        };
        this.rskReportOptionChanged();
        showModal('#processReport');
    }

    rskReportOptionChanged(): void {
        this.reportTypeList = [];
        if (this.processReport.reportOption == "listOfAllRsk") {
            this.reportTypeDisable = true;
            this.printRelAttachDisable = true;
            this.taskPlanningDisable = true;
            this.processReport.includeTaskPlanning = false;
            this.processReport.reportType = null;
            this.processReport.printRelatedAttachments = false;
        } else {
            this.reportTypeDisable = false;
            this.printRelAttachDisable = false;
            this.taskPlanningDisable = false;
            this.processReport.includeTaskPlanning = true;
            this.setRskTypeToRskProcessReportType();
        }
    }

    setRskTypeToRskProcessReportType(): void {
        this.getRskReportTypeByBU().then(()=> {
            if (this.rskTypeToRskProcessReportList == null || this.rskTypeToRskProcessReportList.length < 1) {
                let params: BaseRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.riskManagementService.getRskTypeToRptTypeRelList(params).subscribe(data => {
                    console.log(data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.rskTypeToRskProcessReportList = data.rskTypeToRskProcessReportList;
                        this.filterReportSetup();
                    }
                });
            } else {
                this.filterReportSetup();
            }
        });
    }

    filterReportSetup(): void {
        let selectedRskType = [];
        if (this.processReport.reportOption == "selectedCurRsk") {
            selectedRskType.push(this.domain.rskData.rskType.type);
        } else if (this.processReport.reportOption == "selectedRsk") {
            selectedRskType = this.domain.allSelectedRskListRows.map(item => item.rskType);
        } else {
            selectedRskType = this.domain.originalRskGridData.map(item => item.rskType);
        }

        let reportTypeRelList = this.rskTypeToRskProcessReportList
            .filter(item => selectedRskType.includes(item.rskType))
            .map(item => item.reportSetupType);

        this.reportTypeList = this.rskProcessReportTypeList.map(item => item.rskRptType);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        }
        this.rskProcessReportTypeChanged();
    }

    rskProcessReportTypeChanged(): void {
        let processReportSetup: RskProcessReport = this.rskProcessReportTypeList.find(item => item.rskRptType == this.processReport.reportType);
        this.rskProcessReport = processReportSetup ? processReportSetup : {};
    }

    downloadReport(): void {
        hideModal('#processReport');
        const reportParams = this.prepParamsForReport();
        const listContainer = (reportParams.reportOption != "listOfAllRsk") ? "rsksnList" : null;
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'rsk/rskProcessReport', fields: reportParams, listContainer: listContainer});
    }

    prepParamsForReport(): RskReportRequestDTO {
        let params: RskReportRequestDTO = {
            ...this.processReport,
            'reportBusinessUnit': this.rskProcessReport.businessUnit,
            'businessUnit':       this.userData.businessUnit
        };
        if (this.processReport.reportOption == "selectedCurRsk") {
            params.rsksnList = [];
            if (this.domain.selectedRskListRow && this.domain.selectedRskListRow.rsksn) {
                params.rsksnList.push(this.domain.selectedRskListRow.rsksn);
            }
        } else if (this.processReport.reportOption == "selectedRsk") {
            let selectedRows = this.domain.allSelectedRskListRows;
            params.rsksnList = selectedRows.map(item => item.rsksn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.rsksn = this.rsksn;
        } else {
            params.rsksnList = this.domain.originalRskGridData.map(item => item.rsksn);
        }
        params.rsksn = this.rsksn;
        return params;
    }

    navigateRskRecord ( indexMove: number ): void {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectRskGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectRskGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectRskGridRow( this.domain.currentRskRecordIndex + indexMove );
            }
        }
    }

    selectRskGridRow ( index: number ): void {
        if ( index > -1 ) {
            if (this.domain.getRskRecord()?.rsksn > 0) {
               this.unlockRsk( this.domain.getRskRecord().rsksn );
            }

            this.domain.currentRskRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentRskRecordIndex] );
        }
    }

    cleanUpForPreviousRecord(): void {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockRsk(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeRskRecord();
    }

    subscriptionEnabled (): boolean {
        return this.domain.getRskRecord()?.rsksn && this.domain.rskPwadmin 
                    && (this.domain.rskPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.rskPwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPromp() {
        this.rskSubscriptionComponent.loadComponent()
            .then(element => {
                element.openRskSubscriptionPrompt(
                    this.domain.getRskRecord(),
                    this.domain.rskPwadmin,
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
            });
    }

    /**Called when user click on Ok button in data segment find form*/
    allowReverse() {
        let row = this.domain.getRskRecord();
        if (!row) {
            return false;
        }
        if (this.domain.currentRecordLockedByOther) {
            return false;
        }
        if (row.rskStatus === 'NEW' || row.rskStatus === 'VD') {
            return false;
        }
        if ((this.domain.rskPwadmin.alwRvrsRvsCls !== 'T' || (this.domain.getRskType()?.alwRvrsFromCls !== 'T')) && row.rskStatus === 'CLS') {
            return false;
        }
        let tabList = [ 'list', 'actionhistory', 'closure', 'approvals', 'processing' ];

        if (this.domain.rskPwadmin.alwRvrsRvsOther === 'T' && row.rskStatus === 'WCL' && !this.checkCurrentPage(tabList.splice(0, 3))) {
            return true;
        }
        if (this.domain.rskPwadmin.alwRvrsRvsOther === 'T' && row.rskStatus === 'WA' && !this.checkCurrentPage(tabList.splice(0, 4))) {
            return true;
        }
        if (this.domain.rskPwadmin.alwRvrsRvsOther === 'T' && row.rskStatus === 'WP'  && !this.checkCurrentPage(tabList)) {
            return true;
        }
        if ( this.domain.rskPwadmin.alwRvrsRvsCls === 'T' && row.rskStatus === 'CLS' &&
                !this.checkCurrentPage(tabList.splice(0, 2)) &&
                this.domain.getRskType()?.alwRvrsFromCls === 'T' ) {
            return true;
        }
        return false;
    }

    checkCurrentPage(list: string[]): boolean {
        let response: boolean = false;
        list.forEach(pageName => {
            if (this.navigationService.getCurrentState().name.includes(pageName)) {
                response = true;
            }
        });
        return response;
    }

    reverseClicked () {
        if (this.isEditingRecord()) {
            this.showMessageBox("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalRskStatus = this.targetRskStatusForPage();
        if (this.documentReversalRskStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getRskType()?.rvrsCmntPrmpt === 'T';
            showModal('#documentReversalMess');
        }
    }

    documentReversalClickRestore (): void {
        this.documentReversalComment = "";
    }

    documentReversalClickOk (): void {
        if (this.domain.getRskType()?.rvrsCmntPrmpt === 'T'
                && this.domain.getRskType()?.forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.documentReversalCommentsContainer.instance.focus();
                }, 0);
            });
            return;
        }
        hideModal('#documentReversalMess');
        this.reverseRskRecord();
    }

    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentReversalCommentsContainer, editorConfig);
    }

    targetRskStatusForPage (): string {
        if ( this.checkCurrentPage([ 'identification' ]) ) {
            return 'NEW';
        } else if ( this.checkCurrentPage([ 'processing' ]) ) {
            return 'WP';
        } else if ( this.checkCurrentPage([ 'approvals' ]) ) {
            return 'WA';
        } else if ( this.checkCurrentPage([ 'closure' ]) ) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseRskRecord(): void {
        let params = {
            "rsksn":           this.domain.selectedRskListRow.rsksn,
            "businessUnit":    this.domain.selectedRskListRow.businessUnit ? this.domain.selectedRskListRow.businessUnit : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalRskStatus,
            "comments":        this.documentReversalComment,
            "conditions":      this.getListQueryConditions()
        };
        this.riskManagementService.reverseRskRecord(params).subscribe( data => {
            if ( data.message ) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.rskData, data.rskListRow, false);
                this.domain.dispatchEvent( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
            }
        } );
    }

    canReassign(): boolean {
        return (
            this.domain.rskPwadmin && this.domain.rskPwadmin.alwReassign == 'T' &&
            this.domain.selectedRskListRow && this.domain.selectedRskListRow.rsksn > 0
        );
    }

    reassignRskPrompt(): void {
        let rskRecord: ExtendedRskRecord = this.domain.getRskRecord();
        let rskType: RskTypeHist = lodash.cloneDeep(this.domain.rskData.rskType);
        if (!isNullOrEmpty(rskRecord.rsksn)) {
            this.lockRskRecord(rskRecord.rsksn).then(() => {
                if (this.getRecordLockedInCurrentSession() == rskRecord.rsksn) {
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(rskRecord.rskSupplier, rskRecord.siteCode, true, true, true);
                    this.reassignFindFormSettings = {
                        fromModule:     "RSK",
                        parentType:     rskType,
                        showCCLoginFld: true,
                    }
                    this.reassignFindForm.loadComponent().then(element => {
                        element.openReassignModal(false, supplierRestObj);
                    });
                }
            });
        }
    }

    reassignRsk(event: ReassignFindFormReassignEvent): void {
        this.reassignFindForm.unloadComponent();
        const {newWhoResp, reassignComntText, ccLoginId} = event;
        let rskRecord: ExtendedRskRecord = this.domain.getRskRecord();
        if (!isNullOrEmpty(rskRecord.rskWhoResp) && rskRecord.rskWhoResp == newWhoResp) {
            this.showMessageBox("SAME_WHO_RESP_REASSIGN_WARN", MESSAGE_DIALOG_BOX.OK);
        } else if (!isNullOrEmpty(rskRecord.rsksn)) {
            let validationParams: PortalRequestDTO = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   rskRecord.rskSupplier,
                "siteCode":                   rskRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };
            this.riskManagementService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
                if ( data?.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else if (!data?.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else {
                    let params: ReassignRskRequestDTO = {
                        "rsksn":               rskRecord.rsksn,
                        "businessUnit":        rskRecord.businessUnit,
                        "newRskWhoResp":       newWhoResp,
                        "ccLoginId":           ccLoginId ? ccLoginId : "",
                        "reassignCommentText": reassignComntText ? reassignComntText : null,
                        "conditions":          this.getListQueryConditions()
                    };
                    this.riskManagementService.reassignRskRecord(params).subscribe(data => {
                        if (data.message) {
                            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        } else if (data.rskData) {
                            let message: string = this.getVariMessage('RSK_REASSIGNED_TO') + " " + data.rskData.rskRecord.rskWhoResp;
                            this.showMessageBox(message, MESSAGE_DIALOG_BOX.OK);
                            this.domain.setRskData(data.rskData);
                            this.domain.setSelectedListRow(data.rskData.rskRecord);
                            this.domain.currentGridResults[this.domain.currentRskRecordIndex] = data.rskData.rskRecord;
                            this.domain.setHeaderInfo(data.rskData.rskRecord);
                            this.domain.dispatchEvent(this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED);
                        }
                        this.cancelReassignModal();
                    });
                }
            });
        } else {
            this.cancelReassignModal();
        }
    }

    cancelReassignModal() {
        this.reassignFindForm.unloadComponent();
        this.unlockRsk(this.domain.rskData.rskRecord.rsksn);
    }

    // remove async

    async getRskReportTypeByBU() {
        if (this.rskProcessReportTypeList == null || this.rskProcessReportTypeList.length < 1) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.riskManagementService.getRskProcessReportTypeList(params).subscribe(data => {
                console.log(data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempRskProcessTypeList = [];
                    if (data.rskProcessReportList) {
                        tempRskProcessTypeList = data.rskProcessReportList.sort((a, b) => a.rskRptTypeOrder - b.rskRptTypeOrder);
                    }
                    this.rskProcessReportTypeList = tempRskProcessTypeList;
                }
            });
        }
    }

    processToNextStatus(approvalOrLoginId?: string): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.requireGroupForProcess = false;
            let rsksn: number = this.domain.getRskRecord().rsksn;
            this.lockRskRecord(rsksn);
            let params: RskProcessStatusRequestDTO = {
                "rsksn":             rsksn,
                "businessUnit":      this.userData.businessUnit,
                "conditions":        this.getListQueryConditions(),
                "approvalOrLoginId": approvalOrLoginId
            };
            this.riskManagementService.processToNextStatus(params).subscribe(data => {
                if (data.validationFailed) {
                    this.handleProcessValidationErrors(data.message);
                } else if (data.approvalOrLoginIdRequired) {
                    this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                    let supplierRestObj: any = this.getRestrictSupplierParamInfoObj(this.domain.getRskRecord().rskSupplier, this.domain.getRskRecord().siteCode, true, true, true);
                    this.reassignFindFormSettings = {
                        fromModule: "SINGLE_LOGIN_OR_APPROVAL_GROUP",
                    }
                    this.reassignFindForm.loadComponent().then(element => {
                        element.showPersonApprovalFindForm(false, supplierRestObj);
                    });
                } else if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.saveDataCompleted(data.rskData, data.rskListRow, false);
                    this.domain.dispatchEvent( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockRsk(rsksn);
            });
        });
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId: string): void {
        if (this.nextTaskAfterApprovalGroupFindFormClickOk == "PROCESS") {
            this.processToNextStatus(approvalOrLoginId);
            this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        }
    }
}
