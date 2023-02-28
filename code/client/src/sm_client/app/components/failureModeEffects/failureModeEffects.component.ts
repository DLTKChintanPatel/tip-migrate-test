import { FmeSubscriptionComponent } from './fmeSubscription/fme-subscription.component';
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { FailureModeEffectsCommonController } from "./failureModeEffectsCommon.controller";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { NotificationService } from "../../common/notification/notification.svc";
import { FailureModeEffectsService } from "./failureModeEffects.service";
import { FailureModeEffectsDomain, FailureModeEffectsDomainEventType } from "./failureModeEffects.domain";
import { MessageDialogBoxAngularService } from "../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../common/enums-angular";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { GridComponent, gridDoubleClick } from '../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { BaseRequestDTO } from '../../common/dataservice/dto/baseRequestDTO.model';
import { dateToFrmtDateDetailedCorrectHours, frmtDateDetailedToDate, frmtDateToDate } from '../../utils/dateUtils';
import { FmeCustomDataGetRequestDTO } from '../../common/dataservice/dto/fmeCustomDataGetRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { MemoRequestDTO } from '../../common/dataservice/dto/memoRequestDTO.model';
import { FmeCustomDataSaveRequestDTO } from '../../common/dataservice/dto/fmeCustomDataSaveRequestDTO.model';
import { EnableCustomDataCaptureRequestDTO } from '../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../baseComponent.controller';
import { isNullOrEmpty, objectIsEmpty } from '../../utils/objectUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from '../../utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { FmeReverseRequestDTO } from '../../common/dataservice/dto/fmeReverseRequestDTO.model';
import { SupplierDefaultContactRequestDTO } from '../../common/dataservice/dto/supplierDefaultContactRequestDTO.model';
import { InfoDrillDownType } from '../../common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { FmeType } from '../../common/dataservice/domain/fmeType.model';
import { FmeProcessReport } from '../../common/dataservice/domain/fmeProcessReport.model';
import { FmeProcessStatusRequestDTO } from '../../common/dataservice/dto/fmeProcessStatusRequestDTO.model';
import { ReassignFmeRequestDTO } from '../../common/dataservice/dto/reassignFmeRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { ReassignFindFormReassignEvent, ReassigneeFindFormComponent } from '../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';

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
    templateUrl: './failureModeEffects.html'
})
export class FailureModeEffectsComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeTypeListGridContainer: string;
    fmeTypeListConfigGenericName: string;
    fmeTypeListGridConfig: TipGridConfig<FmeType>;
    findFormLoaded: any;
    nextTaskAfterApprovalGroupFindFormClickOk: string;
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
    requireGroupForProcess: boolean;
    documentReversalFmeStatus: string;
    documentReversalComment: string;
    documentReversalAskComments: boolean;
    reverseCommentEditorInstance: dxHtmlEditor;
    fmeTypeListGridHelper: GridHelper;
    thisContext: any;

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
    
    constructor(public failureModeEffectsService: FailureModeEffectsService, 
            public domain: FailureModeEffectsDomain, 
            public notificationService: NotificationService,
            public tipSharedService: TipSharedService) {
        super('failuremodeeffects', failureModeEffectsService, domain, tipSharedService, notificationService);
        this.thisContext = this;
    }

    ngOnInit(): void {
        super.onInit();
        this.vari = this.tipSharedService.dataService.returnLanguage();
        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.domain.setUserData(this.userData);
        this.fmeTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_LIST_GRID_CONTAINER;
        this.fmeTypeListConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_LIST_GRID_GENERIC_NAME;
        this.domain.allAttachmentBarSettings = [];
        this.findFormLoaded = {};
        this.getFmeAuxiliaryData();
        this.subscribeForRecordLockNotification();
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createFmeApprovalGroup method called in this class
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.HANDLE_PROCESS_VALIDATION_ERRORS, (args: any) => {
            if (this.name != 'failuremodeeffects') {
                this.handleProcessValidationErrors(args.approvalOrLoginId, args.message);
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.PROCESS_TO_NEXT_STATUS, (args: any) => {
            if (this.name == 'failuremodeeffects') {
                this.actuallyProcessToNextStatus(args.approvalOrLoginId, args.userAcceptedAllWarnings);
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.CUSTOM_FIELDS_VALIDATION_SUCCESS, (args: any) => {
            if (this.name == 'failuremodeeffects') {
                this.actuallyProcessToNextStatus(args.approvalOrLoginId, false);
            }
        });
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeTypeListGridHelper = new GridHelper(this.tipSharedService.dataService, this.fmeTypeListGridContainer, 
            this.fmeTypeListConfigGenericName, this.fmeTypeListGridComponent.getGridInstance());
        this.fmeTypeListGridConfig = this.getFmeTypeListGrid();
        this.getEditorConfigDocRev();
    }

    isEditingRecord() {
        return (this.domain.isFmeCreating || this.domain.isFmeUpdating);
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
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.fmeTypeListGridData && this.fmeTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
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
            $log.info( 'onKeyDown', e.event.key );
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
        fmeData.fmeRecord = this.getNewFmeRecord(fmeType);
        fmeData.fmeType = fmeType;
        fmeData.isFmeViewOnly = false;
        this.setOriginalCurrentFmeRecord();
        this.domain.selectedFmeListRow = {};
        this.setDomainFlagsForFmeCreation();
        this.setFmeDataInScreen(fmeData);
        this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_FME);
    }

    getNewFmeRecord(fmeType: FmeType) {
        let newFmeRecord = {
            "revision":     1,
            "fmeStatus":    'NEW',
            "whoModified":  '',
            "fmeWhoResp":   this.userData.loginId,
            "fmeSupplier":  this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "fmenumber":    fmeType ? fmeType.type + '-NEW' : 'FME-NEW',
            "fmeRev":       'A',
            "fmeType":      fmeType ? fmeType.type : null,
            "typeRev":      fmeType ? fmeType.typeRev : null
        };
        return newFmeRecord;
    }

    navigateToApproval() {
        this.tipSharedService.uiRouter.stateService.go('app.failuremodeeffects.fmeapprovals');
    }

    navigateToClosure() {
        this.tipSharedService.uiRouter.stateService.go('app.failuremodeeffects.fmeclosure');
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
                    this.tipSharedService.uiRouter.stateService.go("app.failuremodeeffects.fmelist");
                }
            }
        });
    }

    saveChanges() {
        // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dispatchEvent( this.BROADCAST_MESSAGES.SAVE_FME );
        // });
    }

    cancelChanges() {
        // cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => { TODO:
            this.domain.setIsFmeCreating(false);
            this.domain.setIsFmeUpdating(false);
            if (!objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setFmeDataInScreen(this.getEmptyFmeData());
                this.tipSharedService.uiRouter.stateService.go('app.failuremodeeffects.fmelist');
            }
        // });
    }

    allowPrintReport() {
        //ToDo
        // return true;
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
            // this.processReport.reportType = this.reportTypeList[0];
        }
        this.fmeProcessReportTypeChanged();
    }

    fmeProcessReportTypeChanged() {
        let processReportSetup = this.domain.fmeProcessReportTypeList.find(item => item.fmeRptType == this.processReport.reportType);
        this.fmeProcessReport = processReportSetup ? processReportSetup : {};
    }

    downloadReport (reportType) {
        hideModal('#processReport');
        // downloadFileFromServer('PUT', 'fme/fmeProcessReport', this.prepParamsForReport());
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
            if ( this.domain.getFmeRecord() && this.domain.getFmeRecord().fmesn > 0 ) {
                // todo
                // this.unlockFme( this.domain.getFmeRecord().fmesn );
            }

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
        // this.findFormLoaded.subscriptionPrompt = true;
        // let params = {
        //     "fmesn":                  this.domain.getFmeRecord().fmesn,
        //     "allowSubscribeOwnLogin": this.domain.fmePwadmin.allowSubscribeOwnLogin,
        //     "allowSubscribeAllLogin": this.domain.fmePwadmin.allowSubscribeAllLogin,
        //     "supplier":               this.domain.getFmeRecord().fmeSupplier,
        //     "siteCode":               this.domain.getFmeRecord().siteCode,
        //     "supplierRestricted":     this.domain.supplierRestrictionObj.supplierRestricted
        // };
        // setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
        //     // openFmeSubscriptionPrompt(params);
        // }, 0);

        this.fmeSubscriptionComponent.loadComponent()
            .then(element => {
                element.openFmeSubscriptionPrompt(
                    this.domain.getFmeRecord(),
                    this.domain.fmePwadmin,
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
            });
    }

    getFmeRecordToRead() {
        return lodash.cloneDeep(this.domain.getFmeRecord());
    }

    setCurrentGridRecords(recordList) {
        this.domain.currentGridResults = recordList;
    }

    isGoingToIdentificationToCreate(transitionInfo: StateTransitionInfo) {
        return transitionInfo.goingToState .includes( "app.failuremodeeffects.fmeidentification") && this.domain.isFmeCreating;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (transitionInfo) {
                    if (!this.isFromUIConfig && this.isEditingRecord() && !this.isGoingToIdentificationToCreate(transitionInfo)) {
                        // this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        if (this.name != "failuremodeeffects") {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        return false;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( ( this.name == 'fmeTaskPlan' || !transitionInfo.goingToState.includes( "app.failuremodeeffects" ) || transitionInfo.goingToState.includes( "app.failuremodeeffects.fmelist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockFme( this.getRecordLockedInCurrentSession() );
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeFmeRecord();
                }
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockFme( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn() && this.notificationService) {
                    this.unsubscribeFmeRecord();
                }
                doLogout = false;
                break;
        }
        return doLogout;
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
        // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => { TODO:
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
                    this.domain.dispatchEvent(this.BROADCAST_MESSAGES.HANDLE_PROCESS_VALIDATION_ERRORS, {
                        "approvalOrLoginId": approvalOrLoginId,
                        "message":           data.message
                    });
                } else if (data.approvalOrLoginIdRequired) {
                    this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getFmeRecord().fmeSupplier, this.domain.getFmeRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                    // openPersonApprovalGroupModal( this, "SINGLE_LOGIN_OR_APPROVAL_GROUP", false, false, supplierRestObj);
                } else if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.saveDataCompleted(data.fmeData, data.fmeListRow, false);
                    this.domain.dispatchEvent( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED );
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockFme(fmesn);
            });
        // });
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId) {
        if (this.nextTaskAfterApprovalGroupFindFormClickOk == "PROCESS") {
            this.processToNextStatus(approvalOrLoginId);
            this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        }
    }

    navigateToTabBasedOnStatus() {
        if (this.getFmeRecordToRead().fmeStatus == "WA") {
            this.navigateToApproval();
        } else if (this.getFmeRecordToRead().fmeStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    handleProcessValidationErrors(approvalOrLoginId, message) {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, false);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.domain.dispatchEvent(this.BROADCAST_MESSAGES.PROCESS_TO_NEXT_STATUS, {
                    "approvalOrLoginId":       approvalOrLoginId,
                    "userAcceptedAllWarnings": accept
                });
            }
        });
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
                    this.reverseCommentEditorInstance.focus();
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
        editorConfig.onInitialized = (e) => {
            this.reverseCommentEditorInstance = e.component; //TODO:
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
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(fmeRecord.fmeSupplier, fmeRecord.siteCode, true, true, true);
                    // setTimeout(() => {
                        // showModal('#reassignModel');
                        // openReassignModal(fmeType, this, "FME", this.domain.fmePwadmin.allowReassignEmailCc == 'T', supplierRestObj);
                    // }, 0);

                    this.reassignFindFormSettings = {
                        fromModule: "FME",
                        parentType: fmeType,
                        showCCLoginFld: false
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
        const { newWhoResp, reassignComntText, ccLoginId } = event;
        let fmeRecord = this.domain.getFmeRecord();
        if (!isNullOrEmpty(fmeRecord.fmeWhoResp) && fmeRecord.fmeWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            showModal('#warningMessFme');
            this.cancelReassignModal();
        } else if (!isNullOrEmpty(fmeRecord.fmesn)) {
            let params: ReassignFmeRequestDTO = {
                "fmesn":               fmeRecord.fmesn,
                "businessUnit":        fmeRecord.businessUnit,
                "newFmeWhoResp":       newWhoResp,
                "ccLoginId":           ccLoginId ? ccLoginId : "",
                "reassignCommentText": reassignComntText ? reassignComntText : null,
                "conditions":          this.getListQueryConditions()
            };
            this.failureModeEffectsService.reassignFmeRecord(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.fmeData) {
                    let message = this.getVariMessage('FME_REASSIGNED_TO').replace('%1%', data.fmeData.fmeRecord.fmeWhoResp);
                    this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.setFmeData(data.fmeData);
                    this.domain.setSelectedListRow(data.fmeData.fmeRecord);
                    this.domain.currentGridResults[this.domain.currentFmeRecordIndex] = data.fmeData.fmeRecord;
                    this.domain.setHeaderInfo(data.fmeData.fmeRecord);
                }
                this.cancelReassignModal();
            });
        } else {
            this.cancelReassignModal();
        }
    }

    cancelReassignModal() {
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

    showAuditTrail(a, b) {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("FME", this.domain.fmeData.fmeRecord.fmesn, this.domain.fmeData.fmeRecord.businessUnit)
            })
    }

    dateToFrmtDateDetailedCorrectHoursWrapper(date) {
        return dateToFrmtDateDetailedCorrectHours(date);
    }
}