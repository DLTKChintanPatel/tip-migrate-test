import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import $log from 'hlog';
import DataService from "../../common/dataservice/dataService";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { isNullOrEmpty, objectIsEmpty } from "../../utils/objectUtils";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent, gridDoubleClick } from "../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import { AdvProductQualityDomain, ApqData, APQDomainEvents, ExtendedApqRecord } from "./advProductQuality.domain";
import { AdvProductQualityService } from "./advProductQuality.svc";
import { AdvProductQualityCommonController } from "./advProductQualityCommon.controller";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { TipAttachmentBarComponent } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipDownloadFileComponent } from "../tipBasicComponents/tip-download-file/tip-download-file.component";
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "../../utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { ApqSubscriptionComponent, ApqSubscriptionParentInfo } from "./apqSubscription/apqSubscription.component";
import { BaseRequestDTO } from "../../common/dataservice/dto/baseRequestDTO.model";
import { ApqProcessStatusRequestDTO } from "../../common/dataservice/dto/apqProcessStatusRequestDTO.model";
import { ApqReverseRequestDTO } from "../../common/dataservice/dto/apqReverseRequestDTO.model";
import { ReassignApqRequestDTO } from "../../common/dataservice/dto/reassignApqRequestDTO.model";
import { ApqTaskPlanListRequestDTO } from "../../common/dataservice/dto/apqTaskPlanListRequestDTO.model";
import { ApqProcessReport } from "../../common/dataservice/domain/apqProcessReport.model";
import { ApqTypeRptTypeRel } from "../../common/dataservice/domain/apqTypeRptTypeRel.model";
import { ApqType } from "../../common/dataservice/domain/apqType.model";
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { ApqListResultDTO } from "../../common/dataservice/dto/apqListResultDTO.model";
import { ApqTypeHist } from "../../common/dataservice/domain/apqTypeHist.model";
import { ApqReportRequestDTO } from "../../common/dataservice/dto/apqReportRequestDTO.model";
import { map } from "rxjs/operators";
import { ApqDeleteRequestDTO } from "../../common/dataservice/dto/apqDeleteRequestDTO.model";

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
    templateUrl: './advProductQuality.html'
})
export class AdvProductQualityComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    infoDrillDown: TipInfoDrilldownComponent
    nextTaskAfterApprovalGroupFindFormClickOk: string;
    apqTypeToApqProcessReportList: ApqTypeRptTypeRel[];
    apqProcessReportTypeList: ApqProcessReport[];
    findFormLoaded = { infoDrillDown: false, };
    infoDrillDownAfterInit: Function;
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
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown = element;
        if (this.infoDrillDownAfterInit) {
            this.infoDrillDownAfterInit();
            this.infoDrillDownAfterInit = null;
        }
    }
    @ViewChild('apqTypeGrid') apqTypeGrid: GridComponent;
    apqTypeListGridContainer: string;
    apqTypeListConfigGenericName: string;
    apqTypeListGridConfig: TipGridConfig<ApqType>;
    apqTypeListGridData: ApqType[];
    apqTypeListGridHelper: GridHelper;
    @ViewChild(TipAuditTrailComponent) auditTrailComponent: TipAuditTrailComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(DxHtmlEditorComponent) documentReversalCommentsContainer: DxHtmlEditorComponent;
    @ViewChild(ApqSubscriptionComponent) apqSubscriptionComponent: ApqSubscriptionComponent;
    @ViewChild(ReassigneeFindFormComponent) reassignFindForm: ReassigneeFindFormComponent;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}
    thisContext: any;
    constructor(public dataService: DataService, public uiRouter: UIRouter,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService) {
        super('advproductquality', dataService, uiRouter, domain, tipSharedService, notificationService, advProductQualityService);
        this.thisContext = this;
        this.domain.setUserData(this.userData);
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createApqApprovalGroup method called in this class
        this.apqTypeToApqProcessReportList = null;
        this.apqProcessReportTypeList = null;
        this.domain.allAttachmentBarSettings = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.apqTypeListGridContainer = this.enums.SELECT_APQ_TYPE_LIST_GRID_CONTAINER;
        this.apqTypeListConfigGenericName = this.enums.SELECT_APQ_TYPE_LIST_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
            this.updateTaskPlanData();
        });
        this.getApqAuxiliaryData();
    }

    ngOnDestroy(): void {
        super.onInit();
    }

    ngAfterViewInit(): void {
        this.apqTypeListGridHelper = new GridHelper(this.dataService, this.apqTypeListGridContainer, this.apqTypeListConfigGenericName, this.apqTypeGrid.getGridInstance())
        this.apqTypeListGridConfig = this.getApqTypeListGrid();
    }

    showAuditTrail() {
        this.auditTrailComponent.showAuditTrail("APQ", this.domain.apqData.apqRecord.apqsn, this.domain.apqData.apqRecord.businessUnit)
    }

    drilldownAssignedTo() {
        if (this.findFormLoaded.infoDrillDown) {
            this.infoDrillDown.showInfoDrilldown(this.vari[0].ASSIGNED_TO, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.getApqRecord().apqWhoResp,
                businessUnit: this.userData.businessUnit
            });
        } else {
            this.findFormLoaded.infoDrillDown = true;
            this.infoDrillDownAfterInit = this.drilldownAssignedTo;
        }
    }

    drilldownRevisedBy() {
        if (this.findFormLoaded.infoDrillDown) {
            this.infoDrillDown.showInfoDrilldown(this.vari[0].REVISED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.getApqRecord().whoModified,
                businessUnit: this.userData.businessUnit
            });
        } else {
            this.findFormLoaded.infoDrillDown = true;
            this.infoDrillDownAfterInit = this.drilldownRevisedBy;
        }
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
        return !this.isEditingRecord() &&
            !this.isScreenReadOnly() &&
            (
                (this.domain.currentTab == "apqProcessing" && this.canProcessApqRecordOnProcessingTab()) ||
                (this.domain.currentTab == "apqApproval" && this.getApqRecordToRead().apqStatus == "WA") ||
                (this.domain.currentTab == "apqClosure" && this.canProcessApqRecordOnClosureTab())
            );
    }

    canProcessApqRecordOnProcessingTab() {
        return (this.getApqRecordToRead().apqStatus == "NEW" && lodash.get(this, "domain.apqPwadmin.allowProcNew", "F") == "T")
            || (this.getApqRecordToRead().apqStatus == "WP" && lodash.get(this, "domain.apqPwadmin.allowProcWp", "F") == "T");
    }

    canProcessApqRecordOnClosureTab() {
        return (this.getApqRecordToRead().apqStatus == "WCL" && lodash.get(this, "domain.apqPwadmin.allowProcWcl", "F") == "T" && !this.isClsAssignedToUser(this.getApqRecordToRead(), this.domain.getApqType()));
    }

    isClsAssignedToUser(apqRecord: ExtendedApqRecord, apqType: ApqTypeHist) {
        return (apqType && apqType.restrictCls && apqType.restrictCls == "T" &&
            apqRecord && apqRecord.apqWhoResp &&
            !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, apqRecord.apqWhoResp, this.enums.MODULE_NAME.APQ));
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
        gridConfig.columns = this.advProductQualityService.getApqTypeListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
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
            $log.info('onSelectionChanged', e);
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
            $log.info('onKeyDown', e.event.key);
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
        if (this.isNullOrEmpty(this.apqTypeSelect)) {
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
                    this.uiRouter.stateService.go("app.advproductquality.apqlist");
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
            this.domain.setIsApqCreating(false);
            this.domain.setIsApqUpdating(false);
            if (!objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setApqDataInScreen(this.getEmptyApqData());
                this.uiRouter.stateService.go('app.advproductquality.apqlist');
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
        this.tipDownloadFileComponent
            .downloadFileFromServer({method: "PUT", name: 'apq/apqProcessReport', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let params: ApqReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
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

    navigateApqRecord(indexMove: number) {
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
        let params: ApqSubscriptionParentInfo = {
            "apqsn": this.domain.getApqRecord().apqsn,
            "allowSubscribeOwnLogin": this.domain.apqPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": this.domain.apqPwadmin.allowSubscribeAllLogin,
            "supplier": this.domain.getApqRecord().apqSupplier,
            "siteCode": this.domain.getApqRecord().siteCode,
            "supplierRestricted": this.domain.supplierRestrictionObj.supplierRestricted
        };
        this.apqSubscriptionComponent.openApqSubscriptionPrompt(params);
    }

    getApqRecordToRead() {
        return lodash.cloneDeep(this.domain.getApqRecord());
    }

    insertRecordIntoGrid(listRow: ApqListResultDTO) {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentApqRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(apqListRow: ApqListResultDTO) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, apqListRow);
        let matchFunction = (apqRec1: ApqListResultDTO, apqRec2: ApqListResultDTO) => apqRec1.apqsn == apqRec2.apqsn && apqRec1.businessUnit == apqRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), apqListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), apqListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list: ApqListResultDTO[], record: ApqListResultDTO, match = (a: ApqListResultDTO, b: ApqListResultDTO) => false) {
        let item = list.find(element => match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    saveDataCompleted(apqData: ApqData, apqListRow: ApqListResultDTO, insertNewRecord: boolean, unlock = true) {
        if (unlock) {
            this.unlockApq(this.domain.getApqRecord().apqsn, true);
        }
        this.resetEditFlags();
        if (!objectIsEmpty(apqData)) {
            this.setApqDataInScreen(apqData);
        }
        if (!objectIsEmpty(apqListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(apqListRow);
            }
            this.updateSelectedListRow(apqListRow);
        }
    }

    getCurrentGridRecords() {
        if (!this.domain.currentGridResults) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords() {
        if (!this.domain.originalApqGridData) {
            this.domain.originalApqGridData = [];
        }
        return this.domain.originalApqGridData;
    }

    setCurrentGridRecords(recordList: ApqListResultDTO[]) {
        this.domain.currentGridResults = recordList;
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    // #Record Lock

    processToNextStatus(approvalOrLoginId: string) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.requireGroupForProcess = false;
            let apqsn = this.domain.getApqRecord().apqsn;
            this.lockApq(apqsn);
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
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getApqRecord().apqSupplier, this.domain.getApqRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                    this.reassignFindFormSettings = {
                        fromModule: "SINGLE_LOGIN_OR_APPROVAL_GROUP",
                        approvalOnly: false,
                        supplierRestObj
                    }
                    setTimeout(() => {
                        this.reassignFindForm.showPersonApprovalFindForm(false);
                    }, 100)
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
            this.processToNextStatus(approvalOrLoginId);
            this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        }
    }

    navigateToTabBasedOnStatus() {
        if (this.getApqRecordToRead().apqStatus == "WA") {
            this.navigateToApproval();
        } else if (this.getApqRecordToRead().apqStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    handleProcessValidationErrors(message: string) {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, true);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];

        this.isUserAcceptedWarning(errorMessage, null); // only show prevent messages
    }

    isViewOnlyUIConfig() {
        return lodash.get(this, 'userData.menuAccessMap.APQfrmApqType1080.accessType', null) != 'E';
    }

    validateRequiredCustomFields(viewList = []) {
        let isValid = true;
        let invalidCustomElements = [];
        viewList.forEach(viewName => {
            this.getInvalidCustomElements(viewName, invalidCustomElements);
        });
        if (invalidCustomElements && invalidCustomElements.length > 0) {
            isValid = false;
            let errorMessage = this.prepareErrorMessageForCustomElements(invalidCustomElements);
            this.showErrorMessageForInvalidFields(errorMessage);
        }
        return isValid;
    }

    getInvalidCustomElements(viewName, invalidCustomElements) {
        this[viewName].forEach(element => {
            if (!this.isElementValid(element)) {
                invalidCustomElements.push(element.label);
            }
        });
    }

    isElementValid(element) {
        let isValid = true;
        if (element.isCustomElement && element.isRequired && this.isNullOrEmpty(this.customElementData[element.bindValue])) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.focusId = element.id;
            isValid = false;
        }
        return isValid;
    }

    prepareErrorMessageForCustomElements(invalidCustomElements) {
        let errorMessage = '';
        invalidCustomElements.forEach(key => {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD");
            errorMessage += str.replace("%1%", this.getVariMessage(key)) + '\n';
        });
        return errorMessage;
    }

    showErrorMessageForInvalidFields(errorMessage) {
        this.showWarningMessage(errorMessage)
            .then(() => this.doFocus());
    }

    handleValidationErrors(message, ignoreUiElements) {
        let notFoundFields = [];
        let invalidFields = [];
        let errors = JSON.parse(message);

        Object.keys(errors).forEach(key => {
            if (errors[key] == 'V' || errors[key] == 'N') {
                if (!ignoreUiElements && this.lookUpUIElementById[key]) {
                    this.lookUpUIElementById[key].drawRedBorder = true;
                }
                invalidFields.push(key);
            } else {
                notFoundFields.push(key);
            }
        });
        return this.getPreventOrWarningMessages(invalidFields, notFoundFields);
    }

    getPreventOrWarningMessages(invalidFields, notFoundFields) {
        let errorAndWarningMessageObj = {};
        if (invalidFields && invalidFields.length > 0) {
            errorAndWarningMessageObj["errorMessage"] = this.prepareErrorMessage(invalidFields);
        } else if (notFoundFields && notFoundFields.length > 0) {
            errorAndWarningMessageObj["warningMessage"] = this.prepareWarningMessage(notFoundFields);
        }
        return errorAndWarningMessageObj;
    }

    prepareErrorMessage(invalidFields) {
        let errorMessage = '';
        this.focusId = invalidFields[0];
        invalidFields.forEach(key => {
            let str = this.getVariMessage("ENTER_VALID_VARIABLE");
            if (key == 'apqPo') {
                errorMessage += this.getVariMessage("PLEASE_ENTER_VALID_PO_NUMBER_AND_LINE_AND_RELEASE_COMBINATION") + '\n';
            } else {
                errorMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return errorMessage;
    }

    prepareWarningMessage(notFoundFields) {
        let warningMessage = '';
        this.focusId = notFoundFields[0];
        notFoundFields.forEach(key => {
            if (key == 'apqPo') {
                warningMessage += this.getVariMessage("DO_YOU_WISH_TO_CONTINUE_PO_NUMBER_AND_LINE_AND_RELEASE_NOT_ON_FILE") + '\n';
            } else {
                let str = this.getVariMessage("DO_YOU_WISH_TO_CONTINUE_VALUE_IS_NOT_ON_FILE");
                warningMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return warningMessage;
    }

    isUserAcceptedWarning(errorMessage, warningMessage) {
        if (!this.isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            return Promise.resolve(false);
        } else if (!this.isNullOrEmpty(warningMessage)) {
            return this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return Promise.resolve(true);
                } else {
                    this.doFocus();
                    return Promise.resolve(false);
                }
            });
        }
    }

    getDisplayLabel(key) {
        let displayLabelOfAllValidationRequiredField = this.getAllValidationRequiredFieldWithDisplayLabel();
        return displayLabelOfAllValidationRequiredField[key];
    }

    getAllValidationRequiredFieldWithDisplayLabel() {
        return {
            'apqSummary': 'APQ_SUMMARY',
            'apqPo': 'PO_NUMBER',
            'apqSupplier': 'SUPPLIER',
            'siteCode': 'SITE_CODE',
            'apqPn': 'PART_NUMBER',
            'apqProgramcode': 'PROGRAM_CODE',
            'apqProject': 'PROJECT',
            'apqContract': 'CONTRACT',
            'customerNumber': 'CUSTOMER',
            'owner': 'OWNER',
            'dueDate': 'DATE_DUE',
            'category': 'CATEGORY_CODE',
            'riskAssessmentLevel': 'RISK_ASSESSMENT_LEVEL',
            'apqDocumentCompleted': 'APQP_DOCUMENT_COMPLETE'
        };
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
            if (this.uiRouter.globals.current.name.includes(pageName)) {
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

    getEditorConfigDocRev() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = false;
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
        if (!isNullOrEmpty(apqRecord.apqsn)) {
            this.lockApq(apqRecord.apqsn).then(() => {
                if (this.getRecordLockedInCurrentSession() == apqRecord.apqsn) {
                    this.reassignFindFormSettings = {
                        fromModule: "APQ",
                        parentType: apqType,
                        showCCLoginFld: this.domain.apqPwadmin.allowReassignEmailCc == 'T'
                    }
                    setTimeout(() => {
                        this.reassignFindForm.openReassignModal(false);
                    }, 50);
                }
            });
        }
    }

    reassignApq(event: ReassignFindFormReassignEvent) {
        const {newWhoResp, reassignComntText, ccLoginId} = event;
        let apqRecord = this.domain.getApqRecord();
        if (!this.isNullOrEmpty(apqRecord.apqsn)) {
            let params: ReassignApqRequestDTO = {
                "apqsn": apqRecord.apqsn,
                "businessUnit": apqRecord.businessUnit,
                "newApqWhoResp": newWhoResp,
                "ccLoginId": ccLoginId ? ccLoginId : "",
                "reassignCommentText": reassignComntText ? reassignComntText : null,
                "conditions": this.getListQueryConditions()
            };
            this.advProductQualityService.reassignApqRecord(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.apqData) {
                    let message = this.vari[0].APQ_REASSIGNED_TO + " " + data.apqData.apqRecord.apqWhoResp;
                    this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.setApqData(data.apqData);
                    this.domain.setSelectedListRow(data.apqData.apqRecord);
                    this.domain.currentGridResults[this.domain.currentApqRecordIndex] = data.apqData.apqRecord;
                    this.domain.setHeaderInfo(data.apqData.apqRecord);
                    this.domain.dispatchEvent("APQ_RECORD_CHANGED");
                }
                this.cancelReassignModal();
            });
        } else {
            this.cancelReassignModal();
        }
    }

    cancelReassignModal() {
        this.unlockApq(this.domain.apqData.apqRecord.apqsn);
    }

    updateTaskPlanData() {
        let params: ApqTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "apqsn": this.domain.headerInfo.apqsn
        };
        this.advProductQualityService.getApqTaskPlanList(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.headerInfo.taskPlanData = data.apqTaskPlanList ? data.apqTaskPlanList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1) : [];
                    this.domain.headerInfo.hasTaskPlan = this.domain.headerInfo.taskPlanData.length > 0;
                }
            });
    }

    openPresentationModal() {
        // TODO:
        // openApqStatusPresentationModal(this.domain.headerInfo.taskPlanData, this.domain.headerInfo);
    }

    async getApqReportTypeByBU() {
        if (this.apqProcessReportTypeList == null || this.apqProcessReportTypeList.length < 1) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            const data = await this.advProductQualityService.getApqProcessReportTypeList(params).toPromise()
            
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
}