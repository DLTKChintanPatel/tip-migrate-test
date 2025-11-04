import { Router, RouterModule } from '@angular/router';
'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FailureModeEffectsCommonController } from "./failureModeEffectsCommon.controller";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { FailureModeEffectsService } from "./failureModeEffects.service";
import { FailureModeEffectsDomain } from "./failureModeEffects.domain";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { dateToFrmtDateDetailedCorrectHours, frmtDateToDate } from '../../utils/dateUtils';
import { isNullOrEmpty, isNullOrEmptyString, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { FmeReverseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeReverseRequestDTO.model';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { FmeType } from 'src/sm_client/app/common/dataservice/domain/fmeType.model';
import { FmeProcessReport } from 'src/sm_client/app/common/dataservice/domain/fmeProcessReport.model';
import { FmeProcessStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeProcessStatusRequestDTO.model';
import { ReassignFmeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/reassignFmeRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { ReassignFindFormReassignEvent, ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { FmeSubscriptionComponent } from './fmeSubscription/fme-subscription.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getCustomerName } from '../../utils/customerUtils';
import { FmeRecord } from 'src/sm_client/app/common/dataservice/domain/fmeRecord.model';
import { TipAttributeDirectivesModule } from '../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FmeListComponent } from './fmeList/fmeList.component';
import { FmeIdentificationComponent } from './fmeIdentification/fmeIdentification.component';
import { FmeClosureComponent } from './fmeClosure/fmeClosure.component';
import { FmeApprovalsComponent } from './fmeApprovals/fmeApprovals.component';
import { FmeProcessingComponent } from './fmeProcessing/fmeProcessing.component';
import { FmeActionHistoryComponent } from './fmeActionHistory/fmeActionHistory.component';
import { FmeTaskPlanComponent } from './fmeTaskPlan/fmeTaskPlan.component';

type ProcessReportOption = {
    reportType?: any;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
    businessUnit?: string;
}

@Component({
    selector: 'failure-mode-effects',
    templateUrl: './failureModeEffects.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAuditTrailComponent,
        TipDownloadFileComponent,
        ReassigneeFindFormComponent,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent,
        TipAttributeDirectivesModule,
        FmeListComponent,
        FmeSubscriptionComponent,
        FmeIdentificationComponent,
        FmeClosureComponent,
        FmeApprovalsComponent,
        FmeProcessingComponent,
        FmeActionHistoryComponent,
        FmeTaskPlanComponent,
        TipAttachmentBarComponent
    ],
})
export class FailureModeEffectsComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeTypeListGridContainer: string;
    fmeTypeListConfigGenericName: string;
    fmeTypeListGridConfig: TipGridConfig<FmeType>;
    isFromUIConfig: boolean;
    fmeTypeListGridData: FmeType[];
    fmeTypeSelect: FmeType;
    processReport: ProcessReportOption = {};
    reportTypeList: string[];
    reportTypeDisable: boolean;
    printRelAttachDisable: boolean;
    taskPlanningDisable: boolean;
    fmeProcessReport: FmeProcessReport;
    fmesn: number;
    documentReversalFmeStatus: string;
    documentReversalComment: string;
    documentReversalAskComments: boolean;
    reverseCommentEditorInstance: dxHtmlEditor;
    fmeTypeListGridHelper: GridHelper;
    goingToStateWithoutSaving: string;
    thisContext: any;
    reassignmentSiteCode: string;
    reassignmentSupplier: string;

    @ViewChild(GridComponent) fmeTypeListGridComponent: GridComponent;
    @ViewChild("documentReversalCommentsEditor") documentReversalCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    reassignFindFormSettings: {
        fromModule?: string,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {};

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    fmeSubscriptionComponent = new LazyLoadedChildHelper<FmeSubscriptionComponent>();
    @ViewChild(FmeSubscriptionComponent) set fmeSubscriptionComponentInit(element: FmeSubscriptionComponent) {
        this.fmeSubscriptionComponent.componentSetter(element);
    }
    
    constructor(public failureModeEffectsService: FailureModeEffectsService, public domain: FailureModeEffectsDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, router: Router) {
        super('failuremodeeffects', failureModeEffectsService, domain, tipSharedService, notificationService, router);
        this.thisContext = this;
    }

    ngOnInit(): void {
        super.onInit();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.domain.setUserData(this.userData);
        this.fmeTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_LIST_GRID_CONTAINER;
        this.fmeTypeListConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_LIST_GRID_GENERIC_NAME;
        this.domain.allAttachmentBarSettings = [];
        this.getFmeAuxiliaryData();
        this.subscribeForRecordLockNotification();
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createFmeApprovalGroup method called in this class
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.HANDLE_PROCESS_VALIDATION_ERRORS, (event: any) => {
            if (this.name == 'failuremodeeffects') {
                let args = event.payload;
                this.handleProcessValidationErrors(args.approvalOrLoginId, args.message);
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.PROCESS_TO_NEXT_STATUS, (event: any) => {
            if (this.name == 'failuremodeeffects') {
                let args = event.payload;
                this.actuallyProcessToNextStatus(args.approvalOrLoginId, args.userAcceptedAllWarnings);
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.CUSTOM_FIELDS_VALIDATION_SUCCESS, (event: any) => {
            if (this.name == 'failuremodeeffects') {
                let args = event.payload;
                this.actuallyProcessToNextStatus(args.approvalOrLoginId, false);
            }
        });
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeTypeListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.fmeTypeListGridContainer, 
            this.fmeTypeListConfigGenericName, this.fmeTypeListGridComponent.getGridInstance());
        this.fmeTypeListGridConfig = this.getFmeTypeListGrid();
        this.getEditorConfigDocRev();
        this.auditTrailComponent.loadComponent();
    }

    isInFmeTaskPlan () {
        return this.tipSharedService.stateInfoService.getCurrentState() == 'app.failuremodeeffects.fmetaskplan';
    }

    allowPrev() {
        return ( !this.isInFmeTaskPlan() && this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentFmeRecordIndex > 0 );
    }

    allowNext() {
        return ( !this.isInFmeTaskPlan() && this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentFmeRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    canCreateFmeRecord() {
        return !this.isInFmeTaskPlan() && !this.isEditingRecord() && this.domain.userHasEditAccess && lodash.get(this, "domain.fmePwadmin.allowDocumentCreation", "F") == "T";
    }

    canDeleteFmeRecord() {
        return !this.isInFmeTaskPlan() && !this.isEditingRecord() && !this.isScreenReadOnly();
    }

    canProcessFmeRecord() {
        return !this.isInFmeTaskPlan() && !this.isEditingRecord() &&
            !this.isScreenReadOnly() &&
            (
                (this.domain.currentTab == "fmeProcessing" && this.canProcessFmeRecordOnProcessingTab()) ||
                (this.domain.currentTab == "fmeApproval" && this.getFmeRecordToRead().fmeStatus == "WA") ||
                (this.domain.currentTab == "fmeClosure" && this.canProcessFmeRecordOnClosureTab())
            );
    }

    canProcessFmeRecordOnProcessingTab() {
        return (this.getFmeRecordToRead().fmeStatus == "NEW" && lodash.get(this, "domain.fmePwadmin.allowProcNew", "F") == "T")
            || (this.getFmeRecordToRead().fmeStatus == "WP" && lodash.get(this, "domain.fmePwadmin.allowProcWp", "F") == "T");
    }

    canProcessFmeRecordOnClosureTab() {
        return (this.getFmeRecordToRead().fmeStatus == "WCL" && lodash.get(this, "domain.fmePwadmin.allowProcWcl", "F") == "T");
    }

    saveOrCancelEnabled() {
        return this.isEditingRecord();
    }

    prevRecord () {
        this.navigateFmeRecord ( -1 );
    }

    nextRecord () {
        this.navigateFmeRecord ( 1 );
    }

    firstRecord () {
        this.navigateFmeRecord ( 0 );
    }

    lastRecord () {
        this.navigateFmeRecord( this.domain.currentGridResults.length );
    }

    createFmeRecord() {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };

        this.failureModeEffectsService.getFmeTypesToCreate(params).subscribe( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.fmeTypeListGridData = data.fmeTypeList.sort((fmeType1, fmeType2) => this.compareNumericIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
            }
        });
        this.showFmeTypeModal();
    }

    getFmeTypeListGrid () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeTypeListGridContainer);
        gridConfig.columns = this.failureModeEffectsService.getFmeTypeListGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.fmeTypeListGridData && this.fmeTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.fmeTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.fmeTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onKeyDown', e.event.key );
            if (e.event.key == 'Enter') {
                e.handled = true;
                this.fmeTypeSelectOKClick();
            }
        };

        gridConfig.stateStoring = this.fmeTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.fmeTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    fmeTypeSelectOKClick () {
        if (isNullOrEmpty(this.fmeTypeSelect)) {
            return;
        }
        hideModal('#fmeTypeSelectId');
        let fmeType = this.fmeTypeSelect;
        let fmeData = this.getEmptyFmeData();
        this.getNewFmeRecord(fmeType).then(fmeRecord => {
            fmeData.fmeRecord = fmeRecord;
            fmeData.fmeType = fmeType;
            fmeData.isFmeViewOnly = false;
            this.setOriginalCurrentFmeRecord();
            this.domain.selectedFmeListRow = {};
            this.setDomainFlagsForFmeCreation();
            this.setFmeDataInScreen(fmeData);
            this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_FME);
        });
    }

    getNewFmeRecord(fmeType: FmeType): Promise<FmeRecord> {
        let newFmeRecord = {
            "revision":       1,
            "fmeStatus":      'NEW',
            "whoModified":    '',
            "fmeWhoResp":     this.userData.loginId,
            "fmeDeptResp":    this.userData.deptResp,
            "fmeSupplier":    this.userData.restrictSupplier,
            "siteCode":       this.userData.restrictSupplierSite,
            "businessUnit":   this.userData.businessUnit,
            "modLinkFrom":    '',
            "fmenumber":      fmeType ? fmeType.type + '-NEW' : 'FME-NEW',
            "fmeRev":         'A',
            "fmeType":        fmeType ? fmeType.type : null,
            "typeRev":        fmeType ? fmeType.typeRev : null,
            "customerNumber": this.userData.restrictCustomer,
            "customerName":   ""
        };
        return new Promise((resolve) => {
            if(!isNullOrEmptyString(newFmeRecord.customerNumber)) {
                getCustomerName(newFmeRecord.customerNumber, this.userData.businessUnit, this.angularDataService).then(customerName => {
                    newFmeRecord.customerName = customerName;
                    resolve(newFmeRecord);
                })
                .catch(error => {
                    resolve(newFmeRecord);
                });
            } else {
                resolve(newFmeRecord);
            }
        });
    }

    showFmeTypeModal() {
        showModal( '#fmeTypeSelectId' );
    }

    hideFmeTypeModal() {
        hideModal( '#fmeTypeSelectId' );
    }

    setDomainFlagsForFmeCreation() {
        this.domain.setIsFmeCreating(true);
        this.domain.setIsFmeUpdating(false);
    }

    deleteFmeRecord() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord () {
        let params = {
            "fmesn":        this.domain.selectedFmeListRow.fmesn,
            "businessUnit": this.domain.selectedFmeListRow.businessUnit ? this.domain.selectedFmeListRow.businessUnit : this.userData.businessUnit,
        };
        this.failureModeEffectsService.deleteFme(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // deal with real result list here
                let index = this.domain.originalFmeGridData.indexOf(this.domain.selectedFmeListRow);
                if (index >= 0) {
                    this.domain.originalFmeGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentGridResults.indexOf(this.domain.selectedFmeListRow);
                if (visibleIndex >= 0) {
                    this.domain.currentGridResults.splice(visibleIndex, 1);
                }
                if (this.domain.currentGridResults.length) {
                    this.domain.currentFmeRecordIndex--;
                    this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentFmeRecordIndex]);
                } else {
                    this.domain.currentFmeRecordIndex = 0;
                    this.router.navigate([this.convertStateToRoute('app.failuremodeeffects.fmelist')]);
                }
            }
        });
    }

    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent(this.BROADCAST_MESSAGES.SAVE_FME);
        });
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.setIsFmeCreating(false);
            this.domain.setIsFmeUpdating(false);
            if (!objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setFmeDataInScreen(this.getEmptyFmeData());
                this.router.navigate([this.convertStateToRoute('app.failuremodeeffects.fmelist')]);
            }
        });
    }

    allowPrintReport() {
        return this.domain.allSelectedFmeListRows && this.domain.allSelectedFmeListRows.length > 0;
    }

    openReportModal() {
        this.processReport = {
            'reportOption':            'selectedCurFme',
            'printRelatedAttachments': false,
            'headerImage':             true,
            'includeTaskPlanning':     true,
            'reportType':              null
        };
        this.fmeReportOptionChanged();
        showModal('#processReport');
    }

    fmeReportOptionChanged() {
        console.log("ncReportOptionChanged");
        this.reportTypeList = [];
        if (this.processReport.reportOption == "listOfAllFme") {
            this.reportTypeDisable = true;
            this.printRelAttachDisable = true;
            this.taskPlanningDisable = true;
            this.processReport.includeTaskPlanning = false;
            this.processReport.reportType = null;
        } else {
            this.reportTypeDisable = false;
            this.printRelAttachDisable = false;
            this.taskPlanningDisable = false;
            this.processReport.includeTaskPlanning = true;
            this.setFmeTypeToFmeProcessReportType();
        }
    }

    setFmeTypeToFmeProcessReportType() {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.failureModeEffectsService.getFmeProcessReportTypeList(params).subscribe(data => {
            console.log(data);
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let tempFmeProcessTypeList = [];
                if (data.fmeProcessReportList) {
                    tempFmeProcessTypeList = data.fmeProcessReportList.sort((a, b) => {
                        if (a.fmeRptTypeOrder - b.fmeRptTypeOrder != 0) {
                            return a.fmeRptTypeOrder - b.fmeRptTypeOrder;
                        } else {
                            return a.fmeRptType > b.fmeRptType ? 1 : -1;
                        }
                    });
                }
                this.domain.fmeProcessReportTypeList = tempFmeProcessTypeList;
                this.failureModeEffectsService.getFmeTypeToRptTypeRelList(params).subscribe(data => {
                    console.log(data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.fmeTypeToFmeProcessReportList = data.fmeTypeToFmeProcessReportList;
                        this.filterReportSetup();
                    }
                });
            }
        });
    }

    filterReportSetup() {
        let selectedFmeType = [];
        if (this.processReport.reportOption == "selectedCurFme" && this.domain.fmeData && this.domain.fmeData.fmeType) {
            selectedFmeType.push(this.domain.fmeData.fmeType.type);
        } else if (this.processReport.reportOption == "selectedFme") {
            selectedFmeType = this.domain.allSelectedFmeListRows.map(item => item.fmeType);
        } else {
            selectedFmeType = this.domain.originalFmeGridData.map(item => item.fmeType);
        }

        let reportTypeRelList = this.domain.fmeTypeToFmeProcessReportList
            .filter(item => selectedFmeType.includes(item.fmeType))
            .map(item => item.fmeRptType);

        this.reportTypeList = this.domain.fmeProcessReportTypeList.map(item => item.fmeRptType);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0
            && (!this.processReport.reportType
                 || (this.processReport.reportType
                    && this.reportTypeList.indexOf(this.processReport.reportType) < 0)
            )) {
        }
        this.fmeProcessReportTypeChanged();
    }

    fmeProcessReportTypeChanged() {
        let processReportSetup = this.domain.fmeProcessReportTypeList.find(item => item.fmeRptType == this.processReport.reportType);
        this.fmeProcessReport = processReportSetup ? processReportSetup : {};
    }

    downloadReport () {
        hideModal('#processReport');
        this.tipDownloadFileComponent
            .downloadFileFromServer({method: "PUT", name: 'fme/fmeProcessReport', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'reportBusinessUnit': this.fmeProcessReport.businessUnit,
            'businessUnit':       this.userData.businessUnit
        } as any;
        if (this.processReport.reportOption == "selectedCurFme") {
            params.fmesnList = [];
            if (this.domain.selectedFmeListRow && this.domain.selectedFmeListRow.fmesn) {
                params.fmesnList.push(this.domain.selectedFmeListRow.fmesn);
            }
        } else if (this.processReport.reportOption == "selectedFme") {
            let selectedRows = this.domain.allSelectedFmeListRows;
            params.fmesnList = selectedRows.map(item => item.fmesn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.fmesn = this.fmesn;
        } else {
            params.fmesnList = this.domain.originalFmeGridData.map(item => item.fmesn);
        }
        params.fmesn = this.fmesn;
        return params;
    }

    navigateFmeRecord(indexMove: number) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectFmeGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectFmeGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectFmeGridRow( this.domain.currentFmeRecordIndex + indexMove );
            }
        }
    }

    selectFmeGridRow ( index: number ) {
        if ( index > -1 ) {
            this.domain.currentFmeRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentFmeRecordIndex] );
        }
    }

    getFmeAuxiliaryData () {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.failureModeEffectsService.getFmeAuxiliaryData(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.categoryList = data.categoryList ? data.categoryList : [];
                if (data.fmePwadmin) {
                    this.domain.fmePwadmin = data.fmePwadmin;
                }
            }
        });
    }

    subscriptionEnabled () {
        return !this.isInFmeTaskPlan() && this.domain.getFmeRecord() && this.domain.getFmeRecord().fmesn && this.domain.fmePwadmin && (this.domain.fmePwadmin.allowSubscribeOwnLogin === 'T' || this.domain.fmePwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPromp() {
        this.fmeSubscriptionComponent.loadComponent()
            .then(element => {
                element.openFmeSubscriptionPrompt(
                    this.domain.getFmeRecord(),
                    this.domain.fmePwadmin,
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
            });
    }

    setCurrentGridRecords(recordList) {
        this.domain.currentGridResults = recordList;
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId: string) {
        if (this.nextTaskAfterApprovalGroupFindFormClickOk == "PROCESS") {
            this.processToNextStatus(approvalOrLoginId);
            this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        }
    }

    allowReverse() {
        let row = this.domain.getFmeRecord();
        if (!row) {
            return false;
        }
        if (this.isInFmeTaskPlan()) {
            return false;
        }
        if (this.domain.currentRecordLockedByOther) {
            return false;
        }
        if (row.fmeStatus === 'NEW' || row.fmeStatus === 'VD') {
            return false;
        }
        if ((this.domain.fmePwadmin.alwRvrsRvsCls !== 'T' || (this.domain.getFmeType() && this.domain.getFmeType().alwRvrsFromCls !== 'T')) && row.fmeStatus === 'CLS') {
            return false;
        }
        let tabList = [ 'list', 'actionhistory', 'closure', 'approvals', 'processing' ];

        if (this.domain.fmePwadmin.alwRvrsRvsOther === 'T' && row.fmeStatus === 'WCL' && !this.checkCurrentPage(tabList.splice(0, 3))) {
            return true;
        }
        if (this.domain.fmePwadmin.alwRvrsRvsOther === 'T' && row.fmeStatus === 'WA' && !this.checkCurrentPage(tabList.splice(0, 4))) {
            return true;
        }
        if (this.domain.fmePwadmin.alwRvrsRvsOther === 'T' && row.fmeStatus === 'WP'  && !this.checkCurrentPage(tabList)) {
            return true;
        }
        if ( this.domain.fmePwadmin.alwRvrsRvsCls === 'T' && row.fmeStatus === 'CLS' &&
                !this.checkCurrentPage(tabList.splice(0, 2)) &&
                this.domain.getFmeType() && this.domain.getFmeType().alwRvrsFromCls === 'T' ) {
            return true;
        }
        return false;
    }

    checkCurrentPage(list: string[]) {
        let response = false;
        list.forEach(pageName => {
            if (this.tipSharedService.stateInfoService.getCurrentState().includes(pageName)) {
                response = true;
            }
        });
        return response;
    }

    reverseClicked () {
        if (this.isEditingRecord()) {
            this.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalFmeStatus = this.targetFmeStatusForPage();
        if (this.documentReversalFmeStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getFmeType() && this.domain.getFmeType().rvrsCmntPrmpt === 'T';
            showModal('#documentReversalMess');
        }
    }

    documentReversalClickRestore () {
        this.documentReversalComment = "";
    }

    documentReversalClickOk () {
        if (this.domain.getFmeType() && this.domain.getFmeType().rvrsCmntPrmpt === 'T'
                && this.domain.getFmeType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.documentReversalCommentsEditorComponent.instance.focus();
                }, 0);
            });
            return;
        }
        hideModal('#documentReversalMess');
        this.reverseFmeRecord();
    }

    getEditorConfigDocRev() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentReversalCommentsEditorComponent, editorConfig);
    }

    targetFmeStatusForPage () {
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

    reverseFmeRecord() {
        let params: FmeReverseRequestDTO = {
            "fmesn":           this.domain.selectedFmeListRow.fmesn,
            "businessUnit":    this.domain.selectedFmeListRow.businessUnit ? this.domain.selectedFmeListRow.businessUnit : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalFmeStatus,
            "comments":        this.documentReversalComment,
            "conditions":      this.getListQueryConditions()
        };
        this.failureModeEffectsService.reverseFmeRecord(params).subscribe( data => {
            if ( data.message ) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.fmeData, data.fmeListRow, false);
                this.domain.dispatchEvent( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED );
            }
        } );
    }

    canReassign() {
        return (
            !this.isInFmeTaskPlan() && this.domain.fmePwadmin && this.domain.fmePwadmin.alwReassign == 'T' &&
            this.domain.selectedFmeListRow && this.domain.selectedFmeListRow.fmesn > 0
        );
    }

    reassignFmePrompt() {
        let fmeRecord = this.domain.getFmeRecord();
        let fmeType = lodash.cloneDeep(this.domain.fmeData.fmeType);
        if (!isNullOrEmpty(fmeRecord.fmesn)) {
            this.lockFme(fmeRecord.fmesn).then(() => {
                if (this.getRecordLockedInCurrentSession() == fmeRecord.fmesn) {
                    this.reassignmentSupplier = fmeRecord.fmeSupplier;
                    this.reassignmentSiteCode = fmeRecord.siteCode;
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(fmeRecord.fmeSupplier, fmeRecord.siteCode, true, true, true);
                    this.reassignFindFormSettings = {
                        fromModule: "FME",
                        parentType: fmeType,
                        showCCLoginFld: this.domain.fmePwadmin.allowReassignEmailCc == 'T',
                    }

                    this.reassignFindForm.loadComponent()
                        .then(element => {
                            element.openReassignModal(false, supplierRestObj);
                        })
                }
            });
        }
    }

    reassignFme(event: ReassignFindFormReassignEvent) {
        this.reassignFindForm.unloadComponent();
        const { newWhoResp, reassignComntText, ccLoginId } = event;
        let fmeRecord = this.domain.getFmeRecord();
        if (!isNullOrEmpty(fmeRecord.fmeWhoResp) && fmeRecord.fmeWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            showModal('#warningMessFme');
            this.cancelReassignModal();
        } else if (!isNullOrEmpty(fmeRecord.fmesn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   fmeRecord.fmeSupplier,
                "siteCode":                   fmeRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };
            this.failureModeEffectsService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
                if ( data?.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else if (!data?.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else {
                    let params: ReassignFmeRequestDTO = {
                        "fmesn":               fmeRecord.fmesn,
                        "businessUnit":        fmeRecord.businessUnit,
                        "newFmeWhoResp":       newWhoResp,
                        "ccLoginId":           ccLoginId ? ccLoginId : "",
                        "reassignCommentText": reassignComntText ? reassignComntText : null,
                        "conditions":          this.getListQueryConditions()
                    };
                    this.failureModeEffectsService.reassignFmeRecord(params).subscribe(data => {
                        if (data?.message) {
                            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data?.fmeData) {
                            let message = this.getVariMessage('FME_REASSIGNED_TO').replace('%1%', data.fmeData.fmeRecord.fmeWhoResp);
                            this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.setFmeData(data.fmeData);
                            this.domain.setSelectedListRow(data.fmeData.fmeRecord);
                            this.domain.currentGridResults[this.domain.currentFmeRecordIndex] = data.fmeData.fmeRecord;
                            this.domain.setHeaderInfo(data.fmeData.fmeRecord);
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
        this.unlockFme(this.domain.fmeData.fmeRecord.fmesn);
    }

    compareNumericIgnoringNull(value1: number, value2: number) {
        if (value1 === null) {
            return 1;
        }

        if (value2 === null) {
            return -1;
        }

        if (value1 === value2) {
            return 0;
        }

        return value1 < value2 ? -1 : 1;
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', dateToFrmtDateDetailedCorrectHours(frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("FME", this.domain.fmeData.fmeRecord.fmesn, this.domain.fmeData.fmeRecord.businessUnit)
            })
    }

    dateToFrmtDateDetailedCorrectHoursWrapper(date) {
        return dateToFrmtDateDetailedCorrectHours(date);
    }

    processToNextStatus(approvalOrLoginId: string, userAcceptedAllWarnings?: boolean) {
        if (userAcceptedAllWarnings) {
            this.actuallyProcessToNextStatus(approvalOrLoginId, userAcceptedAllWarnings);
        } else {
            this.domain.dispatchEvent(this.BROADCAST_MESSAGES.VALIDATE_REQUIRED_CUSTOM_FIELDS, {
                "approvalOrLoginId": approvalOrLoginId
            });
        }
    }

    actuallyProcessToNextStatus(approvalOrLoginId: string, userAcceptedAllWarnings: boolean) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.requireGroupForProcess = false;
            let fmesn = this.domain.getFmeRecord().fmesn;
            this.lockFme(fmesn);
            let params: FmeProcessStatusRequestDTO = {
                "fmesn":                   fmesn,
                "businessUnit":            this.userData.businessUnit,
                "conditions":              this.getListQueryConditions(),
                "approvalOrLoginId":       approvalOrLoginId,
                "userAcceptedAllWarnings": userAcceptedAllWarnings
            };
            this.failureModeEffectsService.processToNextStatus(params).subscribe(data => {
                if (data.validationFailed) {
                    this.handleProcessValidationErrors(approvalOrLoginId, data.message);
                } else if (data.approvalOrLoginIdRequired) {
                    this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getFmeRecord().fmeSupplier, this.domain.getFmeRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                    this.reassignFindFormSettings = {
                        fromModule: "SINGLE_LOGIN_OR_APPROVAL_GROUP",
                    }
                    this.reassignFindForm.loadComponent().then(element => {
                        element.showPersonApprovalFindForm(false, supplierRestObj);
                    });
                } else if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.saveDataCompleted(data.fmeData, data.fmeListRow, false);
                    this.domain.dispatchEvent( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED );
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockFme(fmesn);
            });
        });
    }
}
