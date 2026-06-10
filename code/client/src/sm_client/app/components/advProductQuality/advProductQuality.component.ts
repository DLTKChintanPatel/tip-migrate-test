import { Router, RouterModule } from '@angular/router';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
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
    processReport: ProcessReportOption;
    reportTypeList: string[];
    reportTypeDisable: boolean;
    printRelAttachDisable: boolean;
    taskPlanningDisable: boolean;
    apqProcessReport: ApqProcessReport;
    requireGroupForProcess: boolean;
    documentReversalApqStatus: string;
    documentReversalComment: string;
    documentReversalAskComments: boolean;
    reassignmentSupplier: string;
    reassignmentSiteCode: string;
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    apqTaskPlanGridData: ApqTaskPlan[];
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild('apqTypeGrid') apqTypeGrid: GridComponent;
    apqTypeListGridContainer: string;
    apqTypeListConfigGenericName: string;
    apqTypeListGridConfig: TipGridConfig<ApqType>;
    apqTypeListGridData: ApqType[];
    apqTypeListGridHelper: GridHelper;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(DxHtmlEditorComponent) documentReversalCommentsContainer: DxHtmlEditorComponent;
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    apqStatusPresentationModal = new LazyLoadedChildHelper<ApqStatusPresentationModalComponent>();
    @ViewChild(ApqStatusPresentationModalComponent) set apqStatusPresentationModalInit(element: ApqStatusPresentationModalComponent) {
        this.apqStatusPresentationModal.componentSetter(element);
    }
    apqSubscriptionComponent = new LazyLoadedChildHelper<ApqSubscriptionComponent>();
    @ViewChild(ApqSubscriptionComponent) set apqSubscriptionComponentInit(element: ApqSubscriptionComponent) {
        this.apqSubscriptionComponent.componentSetter(element);
    }
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}
    thisContext: any;
    constructor(public angularDataService: AngularDataService, public navigationService: NavigationService, public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public advProductQualityService: AdvProductQualityService, router: Router) {
        super('advproductquality', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);
        this.thisContext = this;
        this.domain.setUserData(this.userData);
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createApqApprovalGroup method called in this class
        this.apqTypeToApqProcessReportList = null;
        this.apqProcessReportTypeList = null;
        this.domain.allAttachmentBarSettings = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.apqTypeListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SELECT_APQ_TYPE_LIST_GRID_CONTAINER;
        this.apqTypeListConfigGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SELECT_APQ_TYPE_LIST_GRID_GENERIC_NAME;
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
        super.onInit();
    }

    ngAfterViewInit(): void {
        this.apqTypeListGridHelper = new GridHelper(this.angularDataService, this.apqTypeListGridContainer, this.apqTypeListConfigGenericName, this.apqTypeGrid.getGridInstance())
        
        // Check if vari exists before using it in grid configuration
        if (this.vari) {
            this.apqTypeListGridConfig = this.getApqTypeListGrid();
        } else {
            // Wait for language to be ready, then initialize
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                const gridConfig = this.getApqTypeListGrid();
                if (gridConfig) {
                    this.apqTypeListGridConfig = gridConfig;
                }
            });
        }
        
        this.setEditorConfigDocRev();
        this.auditTrailComponent.loadComponent();
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("APQ", this.domain.apqData.apqRecord.apqsn, this.domain.apqData.apqRecord.businessUnit)
            })
        
    }

    drilldownAssignedTo() {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].ASSIGNED_TO, {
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
                element.showInfoDrilldown(this.vari[0].REVISED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getApqRecord().whoModified,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    allowPrev() {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex < (this.domain.currentGridResults.length - 1));
    }

    canCreateApqRecord() {
        return !this.isEditingRecord() && this.domain.userHasEditAccess && lodash.get(this, "domain.apqPwadmin.allowDocumentCreation", "F") == "T";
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
        return record && (
            (record.apqStatus == "NEW" && lodash.get(this, "domain.apqPwadmin.allowProcNew", "F") == "T") ||
            (record.apqStatus == "WP" && lodash.get(this, "domain.apqPwadmin.allowProcWp", "F") == "T")
        );
    }

    canProcessApqRecordOnClosureTab() {
        const record = this.getApqRecordToRead();
        return record && (record.apqStatus == "WCL" && lodash.get(this, "domain.apqPwadmin.allowProcWcl", "F") == "T" && !this.isClsAssignedToUser(record, this.domain.getApqType()));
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
        this.navigateApqRecord(this.domain.currentGridResults.length);
    }

    createApqRecord() {
        this.advProductQualityService.getApqTypesToCreate().subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.apqTypeListGridData = data.apqTypeList;
                if (data.apqTypeList && data.apqTypeList.length > 0) {
                    this.showApqTypeModal();
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.vari[0].NO_VALID_APQ_TYPES, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    getApqTypeListGrid() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqTypeListGridContainer);
        
        // Safety check to prevent errors if vari is not yet loaded
        if (!this.vari || !this.vari[0]) {
            console.warn('Language variables not loaded yet for APQ Type List Grid');
            return null;
        }
        
        gridConfig.columns = this.advProductQualityService.getApqTypeListGridColumns(this.vari[0]);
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
                if (this.apqTypeListGridData && this.apqTypeListGridData.length > 0) {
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
        this.domain.selectedApqListRow = {};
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
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord() {
        let params: ApqDeleteRequestDTO = {
            "apqsn": this.domain.selectedApqListRow.apqsn,
            "businessUnit": this.domain.selectedApqListRow.businessUnit ? this.domain.selectedApqListRow.businessUnit : this.userData.businessUnit,
        };
        this.tipSharedService.angularDataService.deleteApq(params).pipe(map(result => result.body)).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // deal with real result list here
                let index = this.domain.originalApqGridData.indexOf(this.domain.selectedApqListRow);
                if (index >= 0) {
                    this.domain.originalApqGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentGridResults.indexOf(this.domain.selectedApqListRow);
                if (visibleIndex >= 0) {
                    this.domain.currentGridResults.splice(visibleIndex, 1);
                }
                if (this.domain.currentGridResults.length) {
                    this.domain.currentApqRecordIndex--;
                    this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentApqRecordIndex]);
                } else {
                    this.domain.currentApqRecordIndex = 0;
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
            if (!objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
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
        this.processReport = {
            'reportOption': 'selectedCurApq',
            'printRelatedAttachments': false,
            'headerImage': true,
            'includeTaskPlanning': true,
        };
        this.apqReportOptionChanged();
        showModal('#processReport');
    }

    apqReportOptionChanged() {
        console.log("ncReportOptionChanged");
        this.reportTypeList = [];
        if (this.processReport.reportOption == "listOfAllApq") {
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
        if (this.processReport.reportOption == "selectedCurApq") {
            selectedApqType.push(this.domain.apqData.apqType.type);
        } else if (this.processReport.reportOption == "selectedApq") {
            selectedApqType = this.domain.allSelectedApqListRows.map(item => item.apqType);
        } else {
            selectedApqType = this.domain.originalApqGridData.map(item => item.apqType);
        }

        let reportTypeRelList = this.apqTypeToApqProcessReportList
            .filter(item => selectedApqType.includes(item.apqType))
            .map(item => item.apqRptType);

        this.reportTypeList = this.apqProcessReportTypeList.map(item => item.apqRptType);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0
            && (!this.processReport.reportType
                || (this.processReport.reportType
                    && this.reportTypeList.indexOf(this.processReport.reportType) < 0)
            )) {
            this.processReport.reportType = this.reportTypeList[0];
        }
        this.apqProcessReportTypeChanged();
    }

    apqProcessReportTypeChanged() {
        let processReportSetup = this.apqProcessReportTypeList.find(item => item.apqRptType == this.processReport.reportType);
        this.apqProcessReport = processReportSetup ? processReportSetup : {};
    }

    downloadReport() {
        hideModal('#processReport');
        const reportParams = this.prepParamsForReport();
        const listContainer = (reportParams.reportOption != "listOfAllApq") ? "apqsnList" : null;
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'apq/apqProcessReport', fields: reportParams, listContainer: listContainer});
    }

    prepParamsForReport() {
        let params: ApqReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit,
            'reportBusinessUnit': ((this.apqProcessReport && this.apqProcessReport.businessUnit) ?  this.apqProcessReport.businessUnit : this.userData.businessUnit)
        };
        if (this.processReport.reportOption == "selectedCurApq") {
            params.apqsnList = [];
            if (this.domain.selectedApqListRow && this.domain.selectedApqListRow.apqsn) {
                params.apqsnList.push(this.domain.selectedApqListRow.apqsn);
            }
        } else if (this.processReport.reportOption == "selectedApq") {
            let selectedRows = this.domain.allSelectedApqListRows;
            params.apqsnList = selectedRows.map(item => item.apqsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.apqsn = this.domain.selectedApqListRow.apqsn;
        } else {
            params.apqsnList = this.domain.originalApqGridData.map(item => item.apqsn);
        }
        params.apqsn = this.domain.selectedApqListRow.apqsn;
        return params;
    }

    navigateApqRecord(indexMove: number): void {
        if (this.domain.currentGridResults) {
            if (indexMove == 0) {
                this.selectApqGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults.length - 1) {
                this.selectApqGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectApqGridRow(this.domain.currentApqRecordIndex + indexMove);
            }
        }
    }

    selectApqGridRow(index: number) {
        if (index > -1) {
            if (this.domain.getApqRecord() && this.domain.getApqRecord().apqsn > 0) {
                // todo
                // this.unlockApq( this.domain.getApqRecord().apqsn );
            }

            this.domain.currentApqRecordIndex = index;
            this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentApqRecordIndex]);
        }
    }

    getApqAuxiliaryData() {
        if (objectIsEmpty(this.domain.apqPwadmin)) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.advProductQualityService.getApqAuxiliaryData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.categoryList = data.categoryList ? data.categoryList : [];
                        if (data.riskAssessmentLevelList) {
                            this.domain.riskAssessmentLevelList = data.riskAssessmentLevelList
                                .map(item => item.riskAssessmentLevel)
                                .sort();
                        }
                        if (data.apqPwadmin) {
                            this.domain.apqPwadmin = data.apqPwadmin;
                        }
                    }
                });
        }
    }

    subscriptionEnabled() {
        return this.domain.getApqRecord() && this.domain.getApqRecord().apqsn && this.domain.apqPwadmin && (this.domain.apqPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.apqPwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPrompt() {
        this.apqSubscriptionComponent.loadComponent()
            .then(element => {
                element.openApqSubscriptionPrompt(
                    this.domain.getApqRecord(),
                    this.domain.apqPwadmin,
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
            });
    }

    getApqRecordToRead() {
        return lodash.cloneDeep(this.domain.getApqRecord());
    }

    setCurrentGridRecords(recordList: ApqListResultDTO[]) {
        this.domain.currentGridResults = recordList;
    }

    // #Record Lock

    process(approvalOrLoginId?: string){
        if(this.domain.apqData.apqRecord && this.domain.apqData.apqRecord.apqsn){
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
        if (this.domain.currentRecordLockedByOther) {
            return false;
        }
        if (row.apqStatus === 'NEW' || row.apqStatus === 'VD') {
            return false;
        }
        if ((this.domain.apqPwadmin.alwRvrsRvsCls !== 'T' || (this.domain.getApqType() && this.domain.getApqType().alwRvrsFromCls !== 'T')) && row.apqStatus === 'CLS') {
            return false;
        }
        let tabList = ['list', 'actionhistory', 'closure', 'approvals', 'processing'];

        if (this.domain.apqPwadmin.alwRvrsRvsOther === 'T' && row.apqStatus === 'WCL' && !this.checkCurrentPage(tabList.splice(0, 3))) {
            return true;
        }
        if (this.domain.apqPwadmin.alwRvrsRvsOther === 'T' && row.apqStatus === 'WA' && !this.checkCurrentPage(tabList.splice(0, 4))) {
            return true;
        }
        if (this.domain.apqPwadmin.alwRvrsRvsOther === 'T' && row.apqStatus === 'WP' && !this.checkCurrentPage(tabList)) {
            return true;
        }
        if (this.domain.apqPwadmin.alwRvrsRvsCls === 'T' && row.apqStatus === 'CLS' &&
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
        this.documentReversalApqStatus = this.targetApqStatusForPage();
        if (this.documentReversalApqStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getApqType() && this.domain.getApqType().rvrsCmntPrmpt === 'T';
            showModal('#documentReversalMess');
        }
    }

    documentReversalClickRestore() {
        this.documentReversalComment = "";
    }

    documentReversalClickOk() {
        if (this.domain.getApqType() && this.domain.getApqType().rvrsCmntPrmpt === 'T'
            && this.domain.getApqType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.documentReversalCommentsContainer.instance.focus();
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
        setHtmlConfigToComponent(this.documentReversalCommentsContainer, editorConfig);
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
            "apqsn": this.domain.selectedApqListRow.apqsn,
            "businessUnit": this.domain.selectedApqListRow.businessUnit ? this.domain.selectedApqListRow.businessUnit : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalApqStatus,
            "comments": this.documentReversalComment,
            "conditions": this.getListQueryConditions()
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
            this.domain.apqPwadmin && this.domain.apqPwadmin.alwReassign == 'T' &&
            this.domain.selectedApqListRow && this.domain.selectedApqListRow.apqsn > 0 &&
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
        let apqType = lodash.cloneDeep(this.domain.apqData.apqType);
        if (!isNullOrEmpty(apqRecord?.apqsn)) {
            this.lockApqRecord(apqRecord.apqsn).then(() => {
                if (this.getRecordLockedInCurrentSession() == apqRecord.apqsn) {
                    this.reassignmentSupplier = apqRecord.apqSupplier;
                    this.reassignmentSiteCode = apqRecord.siteCode; 
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(apqRecord.apqSupplier, apqRecord.siteCode, true, true, true);
                    this.reassignFindFormSettings = {
                        fromModule: "APQ",
                        parentType: apqType,
                        showCCLoginFld: this.domain.apqPwadmin.allowReassignEmailCc == 'T'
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
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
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
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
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
                            let message = this.vari[0].APQ_REASSIGNED_TO + " " + data.apqData.apqRecord?.apqWhoResp;
                            this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.setApqData(data.apqData);
                            this.domain.setSelectedListRow(data.apqData.apqRecord);
                            this.domain.currentGridResults[this.domain.currentApqRecordIndex] = data.apqData.apqRecord;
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
        this.unlockApq(this.domain.apqData.apqRecord.apqsn);
    }

    updateTaskPlanData() {
        // Don't update task plan data if no valid APQ record is selected or if it's from a different business unit
        if (!this.domain.headerInfo.apqsn || 
            !this.domain.getApqRecord() || 
            this.domain.getApqRecord().businessUnit !== this.userData.businessUnit) {
            return;
        }
        
        let params: ApqTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "apqsn": this.domain.headerInfo.apqsn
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
                element.openApqStatusPresentationModal(this.domain.headerInfo.taskPlanData, this.domain.headerInfo);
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
        if (!this.domain.apqData.apqRecord || 
            !this.domain.apqData.apqRecord.apqsn || 
            this.domain.apqData.apqRecord.businessUnit !== this.userData.businessUnit) {
            return;
        }
        
        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        this.domain.apqData.apqRecord.apqsn
        };
        this.angularDataService.getApqTaskPlanList( params ).pipe( map( result => result.body ))
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqTaskPlanGridData = data.apqTaskPlanList ? data.apqTaskPlanList : [];
                    this.validateDueDateAssignedToforTaskCode(approvalOrLoginId);
                }
            } );
    }

    validateDueDateAssignedToforTaskCode(approvalOrLoginId? : string){
        let validationMessage = "";
	    let dateAndAssgnToList:any[] = [];
	    let dateList:any[] = [];
	    let assignToList: any[] = [];
        this.apqTaskPlanGridData.forEach(row => {
            if(this.domain.apqData.apqRecord?.apqStatus == 'WP' && this.domain.apqData.apqType?.validateAssignedToDueDateWp == 'T' && (isNullOrEmpty(row.assignTo) || isNullOrEmpty(row.dateActionDue)))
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
                validationMessage +=  this.vari[0].DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                       + dateAndAssgnToList.toString() + "\n" ;
            }
    
            if(assignToList.length > 0){
                validationMessage += this.vari[0].ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                     + assignToList.toString() + "\n";
            }
    
            if(dateList.length > 0 ){
                validationMessage += this.vari[0].DUE_DATE_REQUIRED_FOR_TASK_CODE + ":"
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
}
