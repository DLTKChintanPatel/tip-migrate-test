import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import $log from 'hlog';
import { RskType } from "../../common/dataservice/domain/rskType.model";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../common/enums-angular";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { RiskManagementDomain, RskDomainEvents } from "./riskManagement.domian";
import { RiskManagementService } from "./riskManagement.svc";

import { RiskManagementCommonController } from "./riskManagementCommon.controller";
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import { isNullOrEmpty } from "../../utils/objectUtils";
import { RiskManagementResponseDTO } from "../../common/dataservice/dto/riskManagementResponseDTO.model";
import { RskRecord } from "../../common/dataservice/domain/rskRecord.model";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { RskTypeRptTypeRel } from "../../common/dataservice/domain/rskTypeRptTypeRel.model";
import { BaseReportDTO } from "../../common/dataservice/dto/baseReportDTO.model";
import { BaseRequestDTO } from "../../common/dataservice/dto/baseRequestDTO.model";
import { RskProcessReport } from "../../common/dataservice/domain/rskProcessReport.model";
import { TipDownloadFileComponent } from "../tipBasicComponents/tip-download-file/tip-download-file.component";
import { RskReportRequestDTO } from "../../common/dataservice/dto/rskReportRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { RiskManagementRequestDTO } from "../../common/dataservice/dto/riskManagementRequestDTO.model";
import { PotentialAreasOfImpactRequestDTO } from "../../common/dataservice/dto/potentialAreasOfImpactRequestDTO.model";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "../../utils/dxUtils/dxHtmlUtils";
import { SupplierDefaultContactRequestDTO } from "../../common/dataservice/dto/supplierDefaultContactRequestDTO.model";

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
    templateUrl: './riskManagement.html'
})
export class RiskManagementComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    thisContext: any;
    rskTypeListGridContainer : GRID_CONTAINERS_GENERIC_NAMES;
    rskTypeListConfigGenericName : GRID_CONTAINERS_GENERIC_NAMES;
    rskTypeListGridConfig: TipGridConfig<RskType>;
    @ViewChild('rskTypeGrid') rskTypeGrid: GridComponent;
    rskTypeGridHelper: GridHelper;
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
    
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild('documentReversalCommentsContainer') documentReversalCommentsContainer: DxHtmlEditorComponent;
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    constructor( public domain: RiskManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public riskManagementService: RiskManagementService) {
            super('riskmanagement', domain, tipSharedService, notificationService, riskManagementService);
            this.domain.setUserData(this.userData);
            this.thisContext = this;
        }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfigDocRev();
    }

    drilldownAssignedTo(): void {
        this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.domain.headerInfo.ncWhoResp,
            businessUnit: this.userData.businessUnit
        });
    }

    drilldownRevisedBy(): void {
        this.showInfoDrillDown(this.vari[0].REVISED_BY, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.domain.headerInfo.whoModified,
            businessUnit: this.userData.businessUnit
        });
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
                (this.domain.currentTab == "rskApproval" && this.getRskRecordToRead().rskStatus == "WA") ||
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
        this.rskTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_RSK_TYPE_LIST_GRID_CONTAINER;
        this.rskTypeListConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.SELECT_RSK_TYPE_LIST_GRID_GENERIC_NAME;
        this.rskTypeListGridConfig = this.getRskTypeListGrid();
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
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (self.rskTypeListGridData && self.rskTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( [0] );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.rskTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (( this.clickTimer && this.lastRowCLickedId === e.rowIndex )) {
                    $log.info("rowIndex: ", e.rowIndex);
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.rskTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter') {
                e.handled = true;
                this.rskTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = this.rskTypeGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.rskTypeGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    rskTypeSelectOKClick (): void {
        if (isNullOrEmpty(this.rskTypeSelect)) {
            return;
        }
        let rskType = this.rskTypeSelect;
        let rskData = this.getEmptyRskData();
        rskData.rskRecord = this.getNewRskRecord(rskType);
        rskData.rskType = rskType;
        rskData.isRskViewOnly = false;
        this.setOriginalCurrentRskRecord();
        this.domain.selectedRskListRow = {};
        this.setDomainFlagsForRskCreation();
        this.setRskDataInScreen(rskData);
        this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_RSK);
    }

    getNewRskRecord(rskType: RskType): RskRecord {
        let newRskRecord: RskRecord = {
            "revision":     1,
            "rskStatus":    'NEW',
            "whoModified":  '',
            "rskWhoResp":   this.userData.loginId,
            "rskSupplier":  this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "rsknumber":    rskType ? rskType.type + '-NEW' : 'RSK-NEW',
            "rskRev":       'A',
            "rskType":      rskType ? rskType.type : null,
            "typeRev":      rskType ? rskType.typeRev : null
        };
        return newRskRecord;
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

    setOriginalCurrentRskRecord(): void {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedRskListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    deleteRskRecord(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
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
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // deal with real result list here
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
                    this.uiRouter.stateService.go("app.riskmanagement.rsklist");
                }
            }
        });
    }

    saveChanges(): void {
        //saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dispatchEvent( this.BROADCAST_MESSAGES.SAVE_RSK );
        //}); To-Do Add
    }

    cancelChanges(): void {
        //cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.setIsRskCreating(false);
            this.domain.setIsRskUpdating(false);
            if (!this.objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setRskDataInScreen(this.getEmptyRskData());
                this.uiRouter.stateService.go('app.riskmanagement.rsklist');
            }
        //});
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
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

        if (this.reportTypeList != null && this.reportTypeList.length > 0
            && (!this.processReport.reportType
                 || (this.processReport.reportType
                    && this.reportTypeList.indexOf(this.processReport.reportType) < 0)
            )) {
            // this.processReport.reportType = this.reportTypeList[0];
        }
        this.rskProcessReportTypeChanged();
    }

    rskProcessReportTypeChanged(): void {
        let processReportSetup: RskProcessReport = this.rskProcessReportTypeList.find(item => item.rskRptType == this.processReport.reportType);
        this.rskProcessReport = processReportSetup ? processReportSetup : {};
    }

    downloadReport(): void {
        hideModal('#processReport');
        this.tipDownloadFileComponent
            .downloadFileFromServer({method: "PUT", name: 'rsk/rskProcessReport', fields: this.prepParamsForReport()});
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
            if ( this.domain.getRskRecord() && this.domain.getRskRecord().rsksn > 0 ) {
                // todo
                // this.unlockRsk( this.domain.getRskRecord().rsksn );
            }

            this.domain.currentRskRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentRskRecordIndex] );
        }
    }

    cleanUpForPreviousRecord(): void {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockRsk(this.getRecordLockedInCurrentSession(), true);
        }
        // To-do this.unsubscribeRskRecord();
    }

    setCurrentRecord ( record ): Promise<any> {
        this.cleanUpForPreviousRecord();
        this.domain.selectedRskListRow = record;
        this.setOriginalCurrentRskRecord();
        this.domain.currentRskRecordIndex = this.domain.currentGridResults.indexOf(record);
        this.domain.setRskData({});
        return firstValueFrom(this.getRskData( record ))
            .then( data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.rskRecord ) {
                    this.setRskDataInScreen(data);
                    this.getPotentialAreasOfImpactList();
                    this.domain.dispatchEvent( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
                }
            } );
    }

    getRskData(record) {
        let params: RiskManagementRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rsksn":        record.rsksn,
        };
        return this.riskManagementService.getRskData( params );
    }

    getRskAuxiliaryData (): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.riskManagementService.getRskAuxiliaryData(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.categoryList = data.categoryList ? data.categoryList : [];
                if (data.rskPwadmin) {
                    this.domain.rskPwadmin = data.rskPwadmin;
                }
            }
        });
    }

    getPotentialAreasOfImpactList(): void {
        let params: PotentialAreasOfImpactRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A",
            "rskType":      this.domain.rskData.rskType.type
        };
        this.angularDataService.getPotentialAreasOfImpactList( params )
            .subscribe( data => {
                $log.info( 'getPotentialAreasOfImpactList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.potentialAreasOfImpactList = lodash.sortBy(data.potentialAreasOfImpactList, [ 'potAreaOfImpactName' ]);
                }
            } );
    }

    subscriptionEnabled (): boolean {
        return this.domain.getRskRecord() && this.domain.getRskRecord().rsksn && this.domain.rskPwadmin 
                    && (this.domain.rskPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.rskPwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPromp() {
        /* To-Do
        this.findFormLoaded.subscriptionPrompt = true;
        let params = {
            "rsksn":                  this.domain.getRskRecord().rsksn,
            "allowSubscribeOwnLogin": this.domain.rskPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": this.domain.rskPwadmin.allowSubscribeAllLogin,
            "userHasEditAccess":      this.domain.userHasEditAccess,
            "supplier":               this.domain.getRskRecord().rskSupplier,
            "siteCode":               this.domain.getRskRecord().siteCode,
            "supplierRestricted":     this.domain.supplierRestrictionObj.supplierRestricted
        };
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openRskSubscriptionPrompt(params);
        }, 0);*/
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
        if ((this.domain.rskPwadmin.alwRvrsRvsCls !== 'T' || (this.domain.getRskType() && this.domain.getRskType().alwRvrsFromCls !== 'T')) && row.rskStatus === 'CLS') {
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
                this.domain.getRskType() && this.domain.getRskType().alwRvrsFromCls === 'T' ) {
            return true;
        }
        return false;
    }

    checkCurrentPage(list: string[]): boolean {
        let response: boolean = false;
        list.forEach(pageName => {
            if (this.uiRouter.globals.current.name.includes(pageName)) {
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
        this.documentReversalRskStatus = this.targetRskStatusForPage();
        if (this.documentReversalRskStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getRskType() && this.domain.getRskType().rvrsCmntPrmpt === 'T';
            showModal('#documentReversalMess');
        }
    }

    documentReversalClickRestore (): void {
        this.documentReversalComment = "";
    }

    documentReversalClickOk (): void {
        if (this.domain.getRskType() && this.domain.getRskType().rvrsCmntPrmpt === 'T'
                && this.domain.getRskType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    getDefaultContacts( rskRecord): void {
        if ( rskRecord && rskRecord.rskSupplier ) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     rskRecord.rskSupplier,
                "siteCode":     isNullOrEmpty( rskRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : rskRecord.siteCode,
                "businessUnit": rskRecord.businessUnit
            };
            this.riskManagementService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#warningMessRsk');
                } else {
                    if (data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignRskPrompt() {
        let rskRecord = this.domain.getRskRecord();
        // let rskType = angular.copy(this.domain.rskData.rskType);
        // if (!this.isNullOrEmpty(rskRecord.rsksn)) {
        //     this.lockRsk(rskRecord.rsksn).then(() => {
        //         if (this.getRecordLockedInCurrentSession() == rskRecord.rsksn) {
        //         this.reassignmentSupplier = rskRecord.rskSupplier;
        //         this.reassignmentSiteCode = rskRecord.siteCode;
        //             let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, rskRecord.rskSupplier, rskRecord.siteCode, true, true, true);
        //             setTimeout(() => {
        //                 angular.element('#reassignModel').modal('show');
        //                 openReassignModal(rskType, this, "RSK", this.domain.rskPwadmin.allowReassignEmailCc == 'T', supplierRestObj);
        //             }, 0);
        //         }
        //     });
        // } TO-DO Implement
    }

    reassignRsk(newWhoResp, reassignComntText, ccLoginId) {
        // let rskRecord = this.domain.getRskRecord();
        // if (!this.isNullOrEmpty(rskRecord.rskWhoResp) && rskRecord.rskWhoResp == newWhoResp) {
        //     this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
        //     angular.element('#warningMessRsk').modal('show');
        // } else if (!this.isNullOrEmpty(rskRecord.rsksn)) {
            // let validationParams = {
            //     "businessUnit":               this.userData.businessUnit,
            //     "loginId":                    newWhoResp,
            //     "supplier":                   rskRecord.rskSupplier,
            //     "siteCode":                   rskRecord.siteCode,
            //     "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                // "ccLoginId":                  ccLoginId
            // };

            // this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
            //     if ( data.data.message ) {
            //         this.warningMessage = data.data.message;
            //         angular.element('#warningMessRsk').modal('show');
            //         this.cancelReassignModal();
            //     } else if (!data.data.valid) {
            //         this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
            //         angular.element('#warningMessRsk').modal('show');
            //         this.cancelReassignModal();
            //     } else {
            //         let params = {
            //             "rsksn":               rskRecord.rsksn,
            //             "businessUnit":        rskRecord.businessUnit,
            //             "newRskWhoResp":       newWhoResp,
            //             "ccLoginId":           ccLoginId ? ccLoginId : "",
            //             "reassignCommentText": reassignComntText ? reassignComntText : null,
            //             "conditions":          this.getListQueryConditions()
            //         };
            //         this.riskManagementService.reassignRskRecord(params).then(data => {
            //             if (data.message) {
            //                 this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            //             } else if (data.rskData) {
            //                 let message = this.getVariMessage('RSK_REASSIGNED_TO') + " " + data.rskData.rskRecord.rskWhoResp;
            //                 this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            //                 this.domain.setRskData(data.rskData);
            //                 this.domain.setSelectedListRow(data.rskData.rskRecord);
            //                 this.domain.currentGridResults[this.domain.currentRskRecordIndex] = data.rskData.rskRecord;
            //                 this.domain.setHeaderInfo(data.rskData.rskRecord);
            //             }
            //             this.cancelReassignModal();
            //         });
            //     }
            // });
        // } else {
        //     this.cancelReassignModal();
        // } To-Do Complete Reass
    }

    cancelReassignModal() {
        //this.unlockRsk(this.domain.rskData.rskRecord.rsksn); To-do
    }


    async getRskReportTypeByBU() {
        if (this.rskProcessReportTypeList == null || this.rskProcessReportTypeList.length < 1) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.riskManagementService.getRskProcessReportTypeList(params).subscribe(data => {
                console.log(data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}