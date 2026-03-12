import { Router, RouterModule } from '@angular/router';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectorRef } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../services/navigation.service';
import lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { isNullOrEmpty, isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { AdvProductQualityDomain, ExtendedApqRecord } from "./advProductQuality.domain";
import { AdvProductQualityService } from "./advProductQuality.svc";
import { AdvProductQualityCommonController } from "./advProductQualityCommon.controller";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { ApqSubscriptionComponent } from "./apq-subscription/apq-subscription.component";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { ApqProcessStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqProcessStatusRequestDTO.model";
import { ApqReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqReverseRequestDTO.model";
import { ReassignApqRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignApqRequestDTO.model";
import { ApqTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanListRequestDTO.model";
import { ApqProcessReport } from "src/sm_client/app/common/dataservice/domain/apqProcessReport.model";
import { ApqTypeRptTypeRel } from "src/sm_client/app/common/dataservice/domain/apqTypeRptTypeRel.model";
import { ApqType } from "src/sm_client/app/common/dataservice/domain/apqType.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ApqListResultDTO } from "src/sm_client/app/common/dataservice/dto/apqListResultDTO.model";
import { ApqReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqReportRequestDTO.model";
import { map } from "rxjs/operators";
import { ApqDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqDeleteRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { ApqStatusPresentationModalComponent } from "./apqTaskPlan/apq-status-presentation-modal/apq-status-presentation-modal.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { ApqTaskPlan } from "src/sm_client/app/common/dataservice/domain/apqTaskPlan.model";

type ProcessReportOption = {
    reportType?: any;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
    businessUnit?: string;
}
@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'adv-product-quality',
    templateUrl: './advProductQuality.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        TipAuditTrailComponent,
        ApqSubscriptionComponent,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent,
        ApqStatusPresentationModalComponent
    ]
})
export class AdvProductQualityComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    nextTaskAfterApprovalGroupFindFormClickOk: string;
    apqTypeToApqProcessReportList: ApqTypeRptTypeRel[];
    apqProcessReportTypeList: ApqProcessReport[];
    apqTypeSelect: ApqType;

    // ✨ SIGNALS: Process Report Configuration
    processReport = signal<ProcessReportOption>({
        reportOption: 'selectedCurApq',
        printRelatedAttachments: false,
        headerImage: true,
        includeTaskPlanning: true,
    });
    reportTypeList = signal<string[]>([]);
    reportTypeDisable = signal<boolean>(false);
    printRelAttachDisable = signal<boolean>(false);
    taskPlanningDisable = signal<boolean>(false);
    apqProcessReport = signal<ApqProcessReport>(null);

    requireGroupForProcess: boolean;

    // ✨ SIGNALS: Document Reversal
    documentReversalApqStatus = signal<string>('');
    documentReversalCommentModel = signal<string>('');
    documentReversalAskComments = signal<boolean>(false);

    // ✨ SIGNALS: Reassignment
    reassignmentSupplier = signal<string>('');
    reassignmentSiteCode = signal<string>('');
    // ✨ Keep LazyLoadedChildHelper for backward compatibility
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    apqStatusPresentationModal = new LazyLoadedChildHelper<ApqStatusPresentationModalComponent>();
    apqSubscriptionComponent = new LazyLoadedChildHelper<ApqSubscriptionComponent>();
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();

    // ✨ NEW: viewChild() signals
    infoDrillDownView = viewChild(TipInfoDrilldownComponent);
    auditTrailView = viewChild(TipAuditTrailComponent);
    apqStatusPresentationModalView = viewChild(ApqStatusPresentationModalComponent);
    apqSubscriptionView = viewChild(ApqSubscriptionComponent);
    reassignFindFormView = viewChild(ReassigneeFindFormComponent);

    apqTypeGrid = viewChild.required<GridComponent>('apqTypeGrid');
    tipDownloadFileComponent = viewChild(TipDownloadFileComponent);
    documentReversalCommentsContainer = viewChild<DxHtmlEditorComponent>('documentReversalCommentsContainer');

    // ✨ SIGNALS: Grid Configuration and Data
    apqTypeListGridContainer: string;
    apqTypeListConfigGenericName: string;
    apqTypeListGridConfig = signal<TipGridConfig<ApqType>>(null);
    apqTypeListGridData = signal<ApqType[]>([]);
    apqTypeListGridHelper: GridHelper;
    apqTaskPlanGridData = signal<ApqTaskPlan[]>([]);
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}
    thisContext: any;
    constructor(
        public angularDataService: AngularDataService,
        public navigationService: NavigationService,
        public domain: AdvProductQualityDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService,
        public router: Router,
        private cdr: ChangeDetectorRef
    ) {
        super('advproductquality', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);
        this.thisContext = this;
        this.domain.setUserData(this.userData);
        this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        this.apqTypeToApqProcessReportList = null;
        this.apqProcessReportTypeList = null;
        this.domain.allAttachmentBarSettings = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.apqTypeListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SELECT_APQ_TYPE_LIST_GRID_CONTAINER;
        this.apqTypeListConfigGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SELECT_APQ_TYPE_LIST_GRID_GENERIC_NAME;

        // ✨ Bridge viewChild signals to LazyLoadedChildHelper
        effect(() => {
            const component = this.infoDrillDownView();
            if (component) this.infoDrillDown.componentSetter(component);
        });

        effect(() => {
            const component = this.auditTrailView();
            if (component) this.auditTrailComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.apqStatusPresentationModalView();
            if (component) this.apqStatusPresentationModal.componentSetter(component);
        });

        effect(() => {
            const component = this.apqSubscriptionView();
            if (component) this.apqSubscriptionComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.reassignFindFormView();
            if (component) this.reassignFindForm.componentSetter(component);
        });
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.navigationService.getCurrentState().name.includes("uiconfig")) {
            this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
                this.updateTaskPlanData();
            });
            this.subscribeToEventQueueService(this.domain, "PROCESS_TO_NEXT_STATUS", () => {
                this.process();
            });
        }
        this.getApqAuxiliaryData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.apqTypeListGridHelper = new GridHelper(
            this.angularDataService,
            this.apqTypeListGridContainer,
            this.apqTypeListConfigGenericName,
            this.apqTypeGrid()?.getGridInstance()
        )

        // Check if lang exists before using it in grid configuration
        if (isObjectNullOrEmpty(this.lang())) {
            // Wait for language to be ready, then initialize
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                const gridConfig = this.getApqTypeListGrid();
                if (gridConfig) {
                    this.apqTypeListGridConfig.set(gridConfig);
                }
            });
        } else {
            this.apqTypeListGridConfig.set(this.getApqTypeListGrid());
        }

        this.setEditorConfigDocRev();
        this.auditTrailComponent.loadComponent();
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("APQ", this.domain.apqData().apqRecord.apqsn, this.domain.apqData().apqRecord.businessUnit)
            })

    }

    drilldownAssignedTo() {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.lang().ASSIGNED_TO, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getApqRecord().apqWhoResp,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    drilldownRevisedBy() {
        if ( this.isFromUIConfig ) {
            return;
        }
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.lang().REVISED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getApqRecord().whoModified,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    allowPrev() {
        return (this.domain.currentGridResults() && !this.isEditingRecord() && this.domain.currentApqRecordIndex() > 0);
    }

    allowNext() {
        return (this.domain.currentGridResults() && !this.isEditingRecord() && this.domain.currentApqRecordIndex() < (this.domain.currentGridResults().length - 1));
    }

    canCreateApqRecord() {
        return !this.isEditingRecord() && this.domain.userHasEditAccess() && this.domain.apqPwadmin()?.allowDocumentCreation == "T";
    }

    canDeleteApqRecord() {
        return !this.isEditingRecord() && !this.isScreenReadOnly();
    }

    canProcessApqRecord() {
        const record = this.getApqRecordToRead();
        return !this.isEditingRecord() &&
            !this.isScreenReadOnly() &&
            record &&
            (
                (this.domain.currentTab == "apqProcessing" && this.canProcessApqRecordOnProcessingTab()) ||
                (this.domain.currentTab == "apqApproval" && record.apqStatus == "WA") ||
                (this.domain.currentTab == "apqClosure" && this.canProcessApqRecordOnClosureTab())
            );
    }

    canProcessApqRecordOnProcessingTab() {
        const record = this.getApqRecordToRead();
        const apqPwadmin = this.domain.apqPwadmin();
        return record && (
            (record.apqStatus == "NEW" && apqPwadmin?.allowProcNew == "T") ||
            (record.apqStatus == "WP" && apqPwadmin?.allowProcWp == "T")
        );
    }

    canProcessApqRecordOnClosureTab() {
        const record = this.getApqRecordToRead();
        return record && (record.apqStatus == "WCL" && this.domain.apqPwadmin()?.allowProcWcl == "T" && !this.isClsAssignedToUser(record, this.domain.getApqType()));
    }

    saveOrCancelEnabled() {
        return this.isEditingRecord();
    }

    prevRecord() {
        this.navigateApqRecord(-1);
    }

    nextRecord() {
        this.navigateApqRecord(1);
    }

    firstRecord() {
        this.navigateApqRecord(0);
    }

    lastRecord() {
        this.navigateApqRecord(this.domain.currentGridResults().length);
    }

    createApqRecord() {
        this.advProductQualityService.getApqTypesToCreate().subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.apqTypeListGridData.set(data.apqTypeList || []);
                this.refreshDataSource.update(val => !val);
                if (data.apqTypeList && data.apqTypeList.length > 0) {
                    this.showApqTypeModal();
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().NO_VALID_APQ_TYPES, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    getApqTypeListGrid() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqTypeListGridContainer);
        
        gridConfig.columns = this.advProductQualityService.getApqTypeListGridColumns(this.lang());
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                const gridData = this.apqTypeListGridData();
                if (gridData && gridData.length > 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (e.currentSelectedRowKeys.length > 0) {
                this.apqTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.apqTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            // TODO: Fix hlog usage - $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter') {
                e.handled = true;
                this.apqTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = this.apqTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.apqTypeListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    apqTypeSelectOKClick() {
        if (isNullOrEmpty(this.apqTypeSelect)) {
            return;
        }
        let apqType = this.apqTypeSelect;
        let apqData = this.getEmptyApqData();
        apqData.apqRecord = this.getNewApqRecord(apqType);
        apqData.apqType = apqType;
        apqData.isApqViewOnly = false;
        this.setOriginalCurrentApqRecord();
        this.domain.selectedApqListRow.set({});
        this.setDomainFlagsForApqCreation();
        this.setApqDataInScreen(apqData);
        this.navigateToIdentification({}, "CREATE_APQ");
    }

    getNewApqRecord(apqType: ApqType) {
        let newApqRecord: ExtendedApqRecord = {
            "revision": 1,
            "apqStatus": 'NEW',
            "whoModified": '',
            "apqWhoResp": this.userData.loginId,
            "apqDeptResp": this.userData.deptResp,
            "apqSupplier": this.userData.restrictSupplier,
            "siteCode": this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "apqnumber": apqType ? apqType.type + '-NEW' : 'APQ-NEW',
            "apqRev": 'A',
            "apqType": apqType ? apqType.type : null,
            "typeRev": apqType ? apqType.typeRev : null
        };
        return newApqRecord;
    }

    showApqTypeModal() {
        showModal('#apqTypeSelectId');
    }

    hideApqTypeModal() {
        hideModal('#apqTypeSelectId');
    }

    setDomainFlagsForApqCreation() {
        this.domain.setIsApqCreating(true);
        this.domain.setIsApqUpdating(false);
    }

    deleteApqRecord() {
        this.tipSharedService.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord() {
        let params: ApqDeleteRequestDTO = {
            "apqsn": this.domain.selectedApqListRow()?.apqsn,
            "businessUnit": this.domain.selectedApqListRow()?.businessUnit ? this.domain.selectedApqListRow()?.businessUnit : this.userData.businessUnit,
        };
        this.tipSharedService.angularDataService.deleteApq(params).pipe(map(result => result.body)).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // deal with real result list here
                const selectedRow = this.domain.selectedApqListRow();
                let index = this.domain.originalApqGridData().indexOf(selectedRow);
                if (index >= 0) {
                    this.domain.originalApqGridData.update(arr => { const newArr = [...arr]; newArr.splice(index, 1); return newArr; });
                }
                let visibleIndex = this.domain.currentGridResults().indexOf(selectedRow);
                if (visibleIndex >= 0) {
                    this.domain.currentGridResults.update(arr => { const newArr = [...arr]; newArr.splice(visibleIndex, 1); return newArr; });
                }
                if (this.domain.currentGridResults().length) {
                    this.domain.currentApqRecordIndex.update(v => v - 1);
                    this.setCurrentRecord(this.domain.currentGridResults()[this.domain.currentApqRecordIndex()]);
                } else {
                    this.domain.currentApqRecordIndex.set(0);
                    this.navigate(['/app/advproductquality/apqlist']);
                }
            }
        });
    }

    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent("SAVE_APQ")
        });
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.resetEditFlags();
            if (!objectIsEmpty(this.domain.originalCurrentSelectedRow())) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow());
            } else {
                this.setApqDataInScreen(this.getEmptyApqData());
                this.navigate(['/app/advproductquality/apqlist']);
            }
        });
    }

    allowPrintReport() {
        //ToDo
        return true;
    }

    openReportModal() {
        this.processReport.set({
            reportOption: 'selectedCurApq',
            printRelatedAttachments: false,
            headerImage: true,
            includeTaskPlanning: true,
        });
        this.apqReportOptionChanged();
        showModal('#processReport');
    }

    apqReportOptionChanged() {
        console.log("ncReportOptionChanged");
        this.reportTypeList.set([]);
        const currentReport = this.processReport();

        if (currentReport.reportOption == "listOfAllApq") {
            this.reportTypeDisable.set(true);
            this.printRelAttachDisable.set(true);
            this.taskPlanningDisable.set(true);
            this.processReport.update(pr => ({
                ...pr,
                includeTaskPlanning: false,
                reportType: null
            }));
        } else {
            this.reportTypeDisable.set(false);
            this.printRelAttachDisable.set(false);
            this.taskPlanningDisable.set(false);
            this.processReport.update(pr => ({
                ...pr,
                includeTaskPlanning: true
            }));
            this.setApqTypeToApqProcessReportType();
        }
    }

    setApqTypeToApqProcessReportType() {
        this.getApqReportTypeByBU().then(() => {
            if (this.apqTypeToApqProcessReportList == null || this.apqTypeToApqProcessReportList.length < 1) {
                let params: BaseRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.advProductQualityService.getApqTypeToRptTypeRelList(params).subscribe(data => {
                    console.log(data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.apqTypeToApqProcessReportList = data.apqTypeToApqProcessReportList;
                        this.filterReportSetup();
                    }
                });
            } else {
                this.filterReportSetup();
            }
        });
    }

    filterReportSetup() {
        let selectedApqType = [];
        const currentReport = this.processReport();

        if (currentReport.reportOption == "selectedCurApq") {
            selectedApqType.push(this.domain.apqData().apqType?.type);
        } else if (currentReport.reportOption == "selectedApq") {
            selectedApqType = this.domain.allSelectedApqListRows().map(item => item.apqType);
        } else {
            selectedApqType = this.domain.originalApqGridData().map(item => item.apqType);
        }

        let reportTypeRelList = this.apqTypeToApqProcessReportList
            .filter(item => selectedApqType.includes(item.apqType))
            .map(item => item.apqRptType);

        let typeList = this.apqProcessReportTypeList.map(item => item.apqRptType);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            typeList = typeList.filter(item => reportTypeRelList.includes(item));
        }

        this.reportTypeList.set(typeList);
        const currentTypeList = this.reportTypeList();

        if (currentTypeList != null && currentTypeList.length > 0
            && (!currentReport.reportType
                || (currentReport.reportType
                    && currentTypeList.indexOf(currentReport.reportType) < 0)
            )) {
            this.processReport.update(pr => ({
                ...pr,
                reportType: currentTypeList[0]
            }));
        }
        this.apqProcessReportTypeChanged();
    }

    apqProcessReportTypeChanged() {
        const currentReport = this.processReport();
        let processReportSetup = this.apqProcessReportTypeList.find(item => item.apqRptType == currentReport.reportType);
        this.apqProcessReport.set(processReportSetup || null);
    }

    downloadReport() {
        hideModal('#processReport');
        const reportParams = this.prepParamsForReport();
        const listContainer = (reportParams.reportOption != "listOfAllApq") ? "apqsnList" : null;
        this.tipDownloadFileComponent()?.downloadFileFromServer({
            method: "PUT",
            name: 'apq/apqProcessReport',
            fields: reportParams,
            listContainer: listContainer
        });
    }

    prepParamsForReport() {
        const currentReport = this.processReport();
        const currentApqProcessReport = this.apqProcessReport();

        let params: ApqReportRequestDTO = {
            ...currentReport,
            businessUnit: this.userData.businessUnit,
            reportBusinessUnit: currentApqProcessReport?.businessUnit || this.userData.businessUnit
        };

        if (currentReport.reportOption == "selectedCurApq") {
            params.apqsnList = [];
            if (this.domain.selectedApqListRow() && this.domain.selectedApqListRow()?.apqsn) {
                params.apqsnList.push(this.domain.selectedApqListRow()?.apqsn);
            }
        } else if (currentReport.reportOption == "selectedApq") {
            let selectedRows = this.domain.allSelectedApqListRows();
            params.apqsnList = selectedRows.map(item => item.apqsn);
        } else if (!currentReport || !currentReport.reportOption) {
            params.apqsn = this.domain.selectedApqListRow()?.apqsn;
        } else {
            params.apqsnList = this.domain.originalApqGridData().map(item => item.apqsn);
        }
        params.apqsn = this.domain.selectedApqListRow()?.apqsn;
        return params;
    }

    navigateApqRecord(indexMove: number): void {
        if (this.domain.currentGridResults()) {
            if (indexMove == 0) {
                this.selectApqGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults().length - 1) {
                this.selectApqGridRow(this.domain.currentGridResults().length - 1);
            } else {
                this.selectApqGridRow(this.domain.currentApqRecordIndex() + indexMove);
            }
        }
    }

    selectApqGridRow(index: number) {
        if (index > -1) {
            if (this.domain.getApqRecord() && this.domain.getApqRecord().apqsn > 0) {
                // todo
                // this.unlockApq( this.domain.getApqRecord().apqsn );
            }

            this.domain.currentApqRecordIndex.set(index);
            this.setCurrentRecord(this.domain.currentGridResults()[this.domain.currentApqRecordIndex()]);
        }
    }

    getApqAuxiliaryData() {
        if (objectIsEmpty(this.domain.apqPwadmin())) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.advProductQualityService.getApqAuxiliaryData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.categoryList.set(data.categoryList ? data.categoryList : []);
                        if (data.riskAssessmentLevelList) {
                            this.domain.riskAssessmentLevelList.set(
                                data.riskAssessmentLevelList
                                    .map(item => item.riskAssessmentLevel)
                                    .sort()
                            );
                        }
                        if (data.apqPwadmin) {
                            this.domain.apqPwadmin.set(data.apqPwadmin);
                        }
                    }
                });
        }
    }

    subscriptionEnabled() {
        return this.domain.getApqRecord() && this.domain.getApqRecord().apqsn && this.domain.apqPwadmin() && (this.domain.apqPwadmin()?.allowSubscribeOwnLogin === 'T' || this.domain.apqPwadmin()?.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPrompt() {
        this.apqSubscriptionComponent.loadComponent()
            .then(element => {
                element.openApqSubscriptionPrompt(
                    this.domain.getApqRecord(),
                    this.domain.apqPwadmin(),
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
            });
    }

    getApqRecordToRead() {
        return lodash.cloneDeep(this.domain.getApqRecord());
    }

    setCurrentGridRecords(recordList: ApqListResultDTO[]) {
        this.domain.currentGridResults.set(recordList);
    }

    // #Record Lock

    process(approvalOrLoginId?: string){
        if(this.domain.apqData().apqRecord && this.domain.apqData().apqRecord.apqsn){
            this.getApqTaskPlanGridAndValidate(approvalOrLoginId);
        }else{
            this.processToNextStatus(approvalOrLoginId);
        }
    }

    processToNextStatus(approvalOrLoginId?: string) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.requireGroupForProcess = false;
            let apqsn = this.domain.getApqRecord().apqsn;
            this.lockApqRecord(apqsn);
            let params: ApqProcessStatusRequestDTO = {
                "apqsn": apqsn,
                "businessUnit": this.userData.businessUnit,
                "conditions": this.getListQueryConditions(),
                "approvalOrLoginId": approvalOrLoginId
            };
            this.advProductQualityService.processToNextStatus(params).subscribe(data => {
                if (data.validationFailed) {
                    this.handleProcessValidationErrors(data.message);
                } else if (data.approvalOrLoginIdRequired) {
                    this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getApqRecord().apqSupplier, this.domain.getApqRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                    this.reassignFindFormSettings = {
                        fromModule: "SINGLE_LOGIN_OR_APPROVAL_GROUP",
                        approvalOnly: false,
                        supplierRestObj
                    }
                    this.reassignFindForm
                        .loadComponent()
                        .then(element => {
                            element.showPersonApprovalFindForm(false);
                        })
                } else if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.saveDataCompleted(data.apqData, data.apqListRow, false);
                    this.domain.dispatchEvent("APQ_RECORD_CHANGED");
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockApq(apqsn);
            });
        });
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId: string) {
        if (this.nextTaskAfterApprovalGroupFindFormClickOk == "PROCESS") {
            this.process(approvalOrLoginId);
            this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        }
    }

    navigateToTabBasedOnStatus() {
        const record = this.getApqRecordToRead();
        if (record && record.apqStatus == "WA") {
            this.navigateToApproval();
        } else if (record && record.apqStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    handleProcessValidationErrors(message: string) {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, true);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];

        this.isUserAcceptedWarning(errorMessage, null); // only show prevent messages
    }

    allowReverse() {
        let row = this.domain.getApqRecord();
        if (!row) {
            return false;
        }
        if (this.domain.currentRecordLockedByOther()) {
            return false;
        }
        if (row.apqStatus === 'NEW' || row.apqStatus === 'VD') {
            return false;
        }
        const apqPwadmin = this.domain.apqPwadmin();
        if ((apqPwadmin?.alwRvrsRvsCls !== 'T' || (this.domain.getApqType() && this.domain.getApqType().alwRvrsFromCls !== 'T')) && row.apqStatus === 'CLS') {
            return false;
        }
        let tabList = ['list', 'actionhistory', 'closure', 'approvals', 'processing'];

        if (apqPwadmin?.alwRvrsRvsOther === 'T' && row.apqStatus === 'WCL' && !this.checkCurrentPage(tabList.splice(0, 3))) {
            return true;
        }
        if (apqPwadmin?.alwRvrsRvsOther === 'T' && row.apqStatus === 'WA' && !this.checkCurrentPage(tabList.splice(0, 4))) {
            return true;
        }
        if (apqPwadmin?.alwRvrsRvsOther === 'T' && row.apqStatus === 'WP' && !this.checkCurrentPage(tabList)) {
            return true;
        }
        if (apqPwadmin?.alwRvrsRvsCls === 'T' && row.apqStatus === 'CLS' &&
            !this.checkCurrentPage(tabList.splice(0, 2)) &&
            this.domain.getApqType() && this.domain.getApqType().alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    checkCurrentPage(list) {
        let response = false;
        list.forEach(pageName => {
            if (this.navigationService.getCurrentState().name.includes(pageName)) {
                response = true;
            }
        });
        return response;
    }

    reverseClicked() {
        if (this.isEditingRecord()) {
            this.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        const targetStatus = this.targetApqStatusForPage();
        this.documentReversalApqStatus.set(targetStatus);
        if (targetStatus) {
            this.documentReversalCommentModel.set("");
            this.documentReversalAskComments.set(
                this.domain.getApqType() && this.domain.getApqType().rvrsCmntPrmpt === 'T'
            );
            showModal('#documentReversalMess');
        }
    }

    documentReversalClickRestore() {
        this.documentReversalCommentModel.set("");
    }

    documentReversalClickOk() {
        const currentComment = this.documentReversalCommentModel();

        if (this.domain.getApqType() && this.domain.getApqType().rvrsCmntPrmpt === 'T'
            && this.domain.getApqType().forceReverseComment === 'T' && currentComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.documentReversalCommentsContainer()?.instance.focus();
                }, 0);
            });
            return;
        }
        hideModal('#documentReversalMess');
        this.reverseApqRecord();
    }

    setEditorConfigDocRev() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = false;

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        const component = this.documentReversalCommentsContainer();
        if (component) {
            setHtmlConfigToComponent(component, editorConfig);
        }
        return editorConfig;
    }

    targetApqStatusForPage() {
        if (this.checkCurrentPage(['identification'])) {
            return 'NEW';
        } else if (this.checkCurrentPage(['processing'])) {
            return 'WP';
        } else if (this.checkCurrentPage(['approvals'])) {
            return 'WA';
        } else if (this.checkCurrentPage(['closure'])) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseApqRecord() {
        let params: ApqReverseRequestDTO = {
            apqsn: this.domain.selectedApqListRow()?.apqsn,
            businessUnit: this.domain.selectedApqListRow()?.businessUnit || this.userData.businessUnit,
            reverseToStatus: this.documentReversalApqStatus(),
            comments: this.documentReversalCommentModel(),
            conditions: this.getListQueryConditions()
        };
        this.advProductQualityService.reverseApqRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.apqData, data.apqListRow, false);
                this.domain.dispatchEvent("APQ_RECORD_CHANGED");
            }
        });
    }

    canReassign() {
        return (
            this.domain.apqPwadmin() && this.domain.apqPwadmin()?.alwReassign == 'T' &&
            this.domain.selectedApqListRow() && this.domain.selectedApqListRow()?.apqsn > 0 &&
            !this.isEditingRecord() && this.isReassignAuthorOnly()
        );
    }

    isReassignAuthorOnly() {
        return (
            this.domain.getApqType() && this.domain.getApqType().limitReassignToAuthor && (this.domain.getApqType().limitReassignToAuthor != "T" ||
                (this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.domain.getApqRecord().apqInspector, this.enums.MODULE_NAME.APQ)))
        );
    }
    
    reassignApqPrompt() {
        let apqRecord = this.domain.getApqRecord();
        let apqType = lodash.cloneDeep(this.domain.apqData().apqType);
        if (!isNullOrEmpty(apqRecord?.apqsn)) {
            this.lockApqRecord(apqRecord.apqsn).then(() => {
                if (this.getRecordLockedInCurrentSession() == apqRecord.apqsn) {
                    this.reassignmentSupplier.set(apqRecord.apqSupplier);
                    this.reassignmentSiteCode.set(apqRecord.siteCode); 
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(apqRecord.apqSupplier, apqRecord.siteCode, true, true, true);
                    this.reassignFindFormSettings = {
                        fromModule: "APQ",
                        parentType: apqType,
                        showCCLoginFld: this.domain.apqPwadmin()?.allowReassignEmailCc == 'T'
                    }

                    this.reassignFindForm.loadComponent()
                        .then(element => {
                            element.openReassignModal(false, supplierRestObj);
                        })
                }
            });
            this.subscribeApqRecord();
        }
    }

    reassignApq(event: ReassignFindFormReassignEvent) {
        this.reassignFindForm.unloadComponent();
        const {newWhoResp, reassignComntText, ccLoginId} = event;
        let apqRecord = this.domain.getApqRecord();
        if (!isNullOrEmpty(apqRecord?.apqWhoResp) && apqRecord?.apqWhoResp == newWhoResp) {
            this.warningMessage = this.lang().SAME_WHO_RESP_REASSIGN_WARN;
            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.cancelReassignModal();
        } else if (!isNullOrEmpty(apqRecord?.apqsn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   apqRecord?.apqSupplier,
                "siteCode":                   apqRecord?.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };
            this.advProductQualityService.validateDocumentReassignmentUser(validationParams).subscribe(data => {
                if ( data?.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else if (!data?.valid) {
                    this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else {
                    let params: ReassignApqRequestDTO = {
                        "apqsn":               apqRecord?.apqsn,
                        "businessUnit":        apqRecord?.businessUnit,
                        "newApqWhoResp":       newWhoResp,
                        "ccLoginId":           ccLoginId ? ccLoginId : "",
                        "reassignCommentText": reassignComntText ? reassignComntText : null,
                        "conditions":          this.getListQueryConditions()
                    };
                    this.advProductQualityService.reassignApqRecord(params).subscribe(data => {
                        if (data?.message) {
                            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data?.apqData) {
                            let message = this.lang().APQ_REASSIGNED_TO + " " + data.apqData.apqRecord?.apqWhoResp;
                            this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.setApqData(data.apqData);
                            this.domain.setSelectedListRow(data.apqData.apqRecord);
                            this.domain.currentGridResults.update(arr => { const newArr = [...arr]; newArr[this.domain.currentApqRecordIndex()] = data.apqData.apqRecord; return newArr; });
                            this.domain.setHeaderInfo(data.apqData.apqRecord);
                            this.domain.dispatchEvent("APQ_RECORD_CHANGED");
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
        this.unlockApq(this.domain.apqData().apqRecord.apqsn);
    }

    updateTaskPlanData() {
        // Don't update task plan data if no valid APQ record is selected or if it's from a different business unit
        if (!this.domain.headerInfo().apqsn ||
            !this.domain.getApqRecord() ||
            this.domain.getApqRecord().businessUnit !== this.userData.businessUnit) {
            return;
        }

        let params: ApqTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "apqsn": this.domain.headerInfo().apqsn
        };
        this.advProductQualityService.getApqTaskPlanList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.updateDataForGanttChart(data.apqTaskPlanList);
                }
            });
    }

    openPresentationModal() {
        this.apqStatusPresentationModal
            .loadComponent()
            .then(element => {
                element.openApqStatusPresentationModal(this.domain.headerInfo().taskPlanData, this.domain.headerInfo());
            })
    }

    async getApqReportTypeByBU() {
        if (this.apqProcessReportTypeList == null || this.apqProcessReportTypeList.length < 1) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            const data = await firstValueFrom(this.advProductQualityService.getApqProcessReportTypeList(params))
            
            if (data.message) {
                let warningMessage = data.message;
                this.showWarningMessage(warningMessage);
                throw "";
            } else {
                let tempApqProcessTypeList = [];
                if (data.apqProcessReportList) {
                    tempApqProcessTypeList = data.apqProcessReportList.sort((a, b) => a.apqRptTypeOrder - b.apqRptTypeOrder);
                }
                this.apqProcessReportTypeList = tempApqProcessTypeList;
            }
        }
    }

    getApqTaskPlanGridAndValidate(approvalOrLoginId?:string){
        // Don't get task plan data if no valid APQ record is selected or if it's from a different business unit
        if (!this.domain.apqData().apqRecord ||
            !this.domain.apqData().apqRecord.apqsn ||
            this.domain.apqData().apqRecord.businessUnit !== this.userData.businessUnit) {
            return;
        }

        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        this.domain.apqData().apqRecord.apqsn
        };
        this.angularDataService.getApqTaskPlanList( params ).pipe( map( result => result.body ))
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqTaskPlanGridData.set(data.apqTaskPlanList || []);
                    this.refreshDataSource.update(val => !val);
                    this.validateDueDateAssignedToforTaskCode(approvalOrLoginId);
                }
            } );
    }

    validateDueDateAssignedToforTaskCode(approvalOrLoginId? : string){
        let validationMessage = "";
	    let dateAndAssgnToList:any[] = [];
	    let dateList:any[] = [];
	    let assignToList: any[] = [];
        const taskPlanData = this.apqTaskPlanGridData();
        taskPlanData.forEach(row => {
            if(this.domain.apqData().apqRecord?.apqStatus == 'WP' && this.domain.apqData().apqType?.validateAssignedToDueDateWp == 'T' && (isNullOrEmpty(row.assignTo) || isNullOrEmpty(row.dateActionDue)))
            {
                if(isNullOrEmpty(row.dateActionDue) && isNullOrEmpty(row.assignTo)){
                    dateAndAssgnToList.push(row.taskCode);
                
                }else if (isNullOrEmpty(row.dateActionDue) && !isNullOrEmpty(row.assignTo)){
                    dateList.push(row.taskCode);
                 
                }else if(isNullOrEmpty(row.assignTo) && !isNullOrEmpty(row.dateActionDue)){
                    assignToList.push(row.taskCode);
                  
                }
                
            }
        }); 

        if(dateAndAssgnToList.length > 0 || assignToList.length > 0  || dateList.length > 0){         
            if(dateAndAssgnToList.length > 0){
                validationMessage +=  this.lang().DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                       + dateAndAssgnToList.toString() + "\n" ;
            }
    
            if(assignToList.length > 0){
                validationMessage += this.lang().ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                     + assignToList.toString() + "\n";
            }
    
            if(dateList.length > 0 ){
                validationMessage += this.lang().DUE_DATE_REQUIRED_FOR_TASK_CODE + ":"
                                     + dateList.toString() + "\n";
            }
        }
        if(validationMessage.length > 0)
        {
            this.tipSharedService.messageDialogBoxService.show(validationMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }else if(isNullOrEmpty(validationMessage)){
            this.processToNextStatus(approvalOrLoginId);
        }

    }

    /**
     * ✨ NEW SIGNAL HELPER METHODS
     */

    /**
     * Updates document reversal comment from DxHtmlEditor
     */
    updateDocumentReversalComment(event: any): void {
        this.documentReversalCommentModel.set(event.value || '');
    }

    /**
     * Updates process report checkbox values
     */
    updateProcessReportCheckbox(property: string, event: any): void {
        const checked = event.target?.checked ?? false;
        this.processReport.update(pr => ({
            ...pr,
            [property]: checked
        }));
    }

    setProcessReportOption(value: string): void {
        this.processReport.update(p => ({...p, reportOption: value}));
        this.apqReportOptionChanged();
    }

    setProcessReportType(value: any): void {
        this.processReport.update(p => ({...p, reportType: value}));
        this.apqProcessReportTypeChanged();
    }

    setProcessReportField(field: keyof ProcessReportOption, value: any): void {
        this.processReport.update(p => ({...p, [field]: value}));
    }
}
