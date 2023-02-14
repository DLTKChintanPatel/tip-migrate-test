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
    BROADCAST_MESSAGES: any = {
        "CREATE_RSK":            'RSK_RECORD_CREATE',
        "SAVE_RSK":              'RSK_RECORD_SAVE',
        "RSK_RECORD_CHANGED":    'RSK_RECORD_CHANGED',
        "MAKE_SCREEN_VIEW_ONLY": "MAKE_SCREEN_VIEW_ONLY"
    };
    processReport: ProcessReportOption;
    reportTypeList: string[];
    reportTypeDisable: boolean;
    printRelAttachDisable: boolean;
    taskPlanningDisable: boolean;
    rskTypeToRskProcessReportList: RskTypeRptTypeRel[];
    rskProcessReportTypeList: RskProcessReport[];
    rskProcessReport: RskProcessReport;
    
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    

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

    isEditingRecord(): boolean {
        return (this.domain.isRskCreating || this.domain.isRskUpdating);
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

    getEmptyRskData(): RiskManagementResponseDTO {
        return {
            "rskRecord":      {},
            "rskType":        {},
            "additionalInfo": {
                "partDescription": null
            },
            "isRskViewOnly": true
        };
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

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage: RskDomainEvents = null): void {
        if (this.objectIsEmpty(stateParams) && this.uiRouter.globals.current.name.includes('app.riskmanagement.rskidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent( alternateBroadcastMessage );
            }
        } else {
            this.uiRouter.stateService.go( 'app.riskmanagement.rskidentification', stateParams );
        }
    }

    navigateToProcessing(): void {
        this.uiRouter.stateService.go('app.riskmanagement.rskprocessing');
    }

    navigateToApproval(): void {
        this.uiRouter.stateService.go('app.riskmanagement.rskapprovals');
    }

    navigateToClosure(): void {
        this.uiRouter.stateService.go('app.riskmanagement.rskclosure');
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

    filterReportSetup() {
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

    showMessageBox(message: string, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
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

    getRskRecordToRead() {
        return lodash.cloneDeep(this.domain.getRskRecord());
    }

    doFocus() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    getAllDateFieldsOfRskRecord() {
        return [ 'rskDateCreat', 'dateModified', 'dueDate', 'rskExtension', 'dateRiskCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (rskRecord) {
        if (rskRecord) {
            let allDateFields = this.getAllDateFieldsOfRskRecord();
            allDateFields.forEach(dateField => {
                rskRecord[dateField] = rskRecord[dateField] ? this.dateToFrmtDateDetailedCorrectHours(rskRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (rskRecord) {
        if (rskRecord) {
            let allDateFields = this.getAllDateFieldsOfRskRecord();
            allDateFields.forEach(dateField => {
                rskRecord[dateField] = rskRecord[dateField] ? this.frmtDateToDate(rskRecord[dateField]) : null;
            });
        }
    }

    resetRskRecordTextAttachmentEditFlags(rskRecord) {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isRiskAttachmentRevised" ];
        textAttachmentEditFlags.forEach(flagName => rskRecord[flagName] = 'F');
    }

    dataModified(lockRecord = true) {
        this.domain.setIsRskUpdating(true);
        if (lockRecord && !this.domain.isRskCreating) {
            this.lockRsk(this.domain.getRskRecord().rsksn);
        }
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from RSK Type setup*/
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "RSK"
        };
        openDataSegmentFindForm(this, false, findFormParams);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateRskType(this);
                }
            }
        }
    }

    updateCustomElementsValidations(self) {
        if (self.lookUpUIElementById) {
            for (let key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if (self.lookUpUIElementById[key].isRequired != self.lookUpUIElementById[key].forceRequired) {
                        self.lookUpUIElementById[key].isRequired = self.lookUpUIElementById[key].forceRequired;
                        self.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView, isReadOnly) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateRskType(this);
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isReadOnly);
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings(isReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isReadOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": isReadOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let moduleFk = this.domain.getRskType() ? this.domain.getRskType().rskTypePk : 0;
        let moduleRev = this.domain.getRskType() ? this.domain.getRskType().typeRev : 0;
        let moduleSn = 0;
        let params = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "RSK",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.riskManagementService.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], false);
                            this.adminDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        } else {
            return this.$q.resolve([]);
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(rskRecord) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if (rskRecord && rskRecord.rsksn && elementIdList.length > 0) {
            let params = {
                "elementIdList": elementIdList,
                "rsksn":         rskRecord.rsksn,
                "screenName":    this.name,
                "businessUnit":  rskRecord.businessUnit
            };
            return this.riskManagementService.getSavedCustomElementDataForRsk( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.showWarningMessage(message);
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData );
                    }
                }
            } );
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    getMemoTextByMtsn( mtsn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'RSK',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.riskManagementService.getMemoText( params ).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (rskRecord) {
        let dataToSave = this.createCustomElemenetDataDto();
        return this.$q((resolve, reject) => {
            if (rskRecord && rskRecord.rsksn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "rsksn":              rskRecord.rsksn,
                    "screenName":         this.name
                };
                this.riskManagementService.saveCustomElementDataForRsk(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.showWarningMessage(message);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled':
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        let moduleFk = this.domain.getRskType() ? this.domain.getRskType().rskTypePk : 0;
        let moduleRev = this.domain.getRskType() ? this.domain.getRskType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "RSK",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.riskManagementService.updateRecordsToElementsRelation(params).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    showWarningMessage(msgKey) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    insertRecordIntoGrid(listRow) {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentRskRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(rskListRow) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (this.objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, rskListRow);
        let matchFunction = (rskRec1, rskRec2) =>  rskRec1.rsksn == rskRec2.rsksn && rskRec1.businessUnit == rskRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), rskListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), rskListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    setRskDataInScreen(rskData) {
        if (rskData) {
            this.domain.setRskData(rskData);
            this.domain.setRskRecord({ ...this.domain.getRskRecord(), ...this.domain.getRskRecordAdditionalInfo() });
            this.formatStringToDate(this.domain.getRskRecord());
            this.resetRskRecordTextAttachmentEditFlags(this.domain.getRskRecord());
            this.domain.setHeaderInfo(this.domain.getRskRecord());
            if (rskData.isRskViewOnly) {
                this.makeScreenViewOnly();
            }
            // this.scope.$broadcast( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
        } else {
            this.setRskDataInScreen(this.getEmptyRskData());
        }
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsRskRecordViewOnly(true);
        this.scope.$broadcast(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY);
    }

    saveDataCompleted(rskData, rskListRow, insertNewRecord, unlock = true) {
        this.resetEditFlags();
        if (!this.objectIsEmpty(rskData)) {
            this.setRskDataInScreen(rskData);
        }
        if (!this.objectIsEmpty(rskListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(rskListRow);
            }
            this.updateSelectedListRow(rskListRow);
        }
        if (unlock) {
            this.unlockRsk(this.domain.getRskRecord().rsksn, true);
        }
    }

    resetEditFlags() {
        this.domain.setIsRskCreating(false);
        this.domain.setIsRskUpdating(false);
    }

    getCurrentGridRecords() {
        if (!this.domain.currentGridResults) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords() {
        if (!this.domain.originalRskGridData) {
            this.domain.originalRskGridData = [];
        }
        return this.domain.originalRskGridData;
    }

    setCurrentGridRecords(recordList) {
        this.domain.currentGridResults = recordList;
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    // #Record Lock

    shouldCheckRecordLockInThisScreen() {
        return this.name != 'riskmanagement' && this.getCurrentRecordSn() > 0;
    }

    shouldSubscribeToRecordLockForCurrentRecord() {
        return this.isCurrentRecordLockedByCurrentSession() || !this.isCurrentRecordLocked();
    }

    subscribeForRecordLockNotification() {
        if (this.shouldCheckRecordLockInThisScreen()) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.getCurrentRecordSn(), true)
                .then( () => {
                    if ( this.shouldSubscribeToRecordLockForCurrentRecord() ) {
                        this.subscribeRskRecord();
                    }
                });
        }
    }

    checkRecordLockStatus(lockSn, showInfoMessageIfLockedByOther) {
        this.resetRecordLockInformation();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "RSK"
        };
        return this.dataService.recordLockStatus(params)
            .then( result => result.data)
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther);
            });
    }

    handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            if (showInfoMessageIfLockedByOther) {
                this.showWarningMessage(this.getRecordLockStatusMessage());
            }
        } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
            return this.handleRecordLockedByLoggedInUser(lockSn, data.lockedInOtherSession, data);
        } else {
            this.resetRecordLockInformation();
        }
    }

    handleRecordLockedByLoggedInUser(lockSn, lockedInOtherSession, recordLockStatus) {
        if (lockedInOtherSession === 'T') {
            return this.showMessageBox("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return this.updateRecordLockWithNewSession("RSK", lockSn);
                    } else {
                        this.setRecordLockedByOther(recordLockStatus);
                    }
                });
        } else {
            this.setRecordLockedInCurrentSession(lockSn, recordLockStatus);
        }
        return Promise.resolve();
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "RSK", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.setRecordLockedInCurrentSession(data.lockSn, data);
                },
                "handleLockInOtherSession": () => {
                    this.setRecordLockedByOther(data);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };
        return this.dataService.updateRecordLockWithNewSession(params)
            .then(result => result.data)
            .then(data => {
                if (data) {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                        this.setRecordLockedByOther(data.lockStatus);
                    } else if (data.recordLock) {
                        this.setRecordLockedInCurrentSession(data.recordLock.lockSn, data.lockStatus);
                    } else {
                        this.setRecordLockedByOther(data.lockStatus);
                    }
                }
            });
    }

    lockRsk ( lockSn ) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                cleanUpPromise = this.unlockRsk(this.getRecordLockedInCurrentSession(), true);
            }
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "RSK",
            };

            return this.dataService.lockRecord(params)
                .then( result => result.data)
                .then(data => {
                    this.handleRecordLockStatusResponse(data.lockStatus, lockSn, false);
                });
        } else {
            return Promise.resolve(false);
        }
    }

    unlockRsk ( lockSn, cleanup ) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "RSK"
            };
            this.dataService.unLockRecord( params, cleanup );
            this.resetRecordLockInformation();
        }
    }

    getRecordLockedInCurrentSession() {
        return this.domain.lockedSnInCurrentSession;
    }

    isCurrentRecordLockedByOther() {
        return this.domain.currentRecordLockedByOther;
    }

    isCurrentRecordLockedByCurrentSession() {
        return this.getRecordLockedInCurrentSession() > 0;
    }

    getRecordLockStatusMessage() {
        return this.domain.recordLockStatusMessage;
    }

    isCurrentRecordLocked() {
        return this.isCurrentRecordLockedByCurrentSession() || this.isCurrentRecordLockedByOther();
    }

    setRecordLockedByOther(recordLockStatus) {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = true;
        if (!this.objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
        }
        this.makeScreenViewOnly();
    }

    resetRecordLockInformation() {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = "";
    }

    setRecordLockedInCurrentSession(sn, recordLockStatus) {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
    }

    getSubscriptionTokenForCurrentRskRecord(rsksn) {
        if (!rsksn) {
            rsksn = this.getCurrentRecordSn();
        }
        return "RSK" + rsksn + this.userData.businessUnit;
    }

    getCurrentRecordSn() {
        return lodash.get(this, "domain.selectedRskListRow.rsksn", 0);
    }

    isScreenReadOnly() {
        return !this.doesUserHasEditMenuAccessOnScreen() || this.objectIsEmpty(this.domain.rskData) || this.domain.isRskRecordViewOnly();
    }

    unsubscribeRskRecord() {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(rsksn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentRskRecord(rsksn), this);
            });
        }
    }

    subscribeRskRecord() {
        if (this.notificationService) {
            this.unsubscribeRskRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentRskRecord(), this);
            this.subscribedRecords.push(this.getCurrentRecordSn());
        }
    }

    // TODO:

    isGoingToIdentificationToCreate() {
        return this.getGoingToState().includes( "app.riskmanagement.rskidentification") && this.domain.isRskCreating;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    if (!this.isFromUIConfig && this.isEditingRecord() && !this.isGoingToIdentificationToCreate()) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        if (this.name != "riskmanagement") {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( ( this.name == 'rskTaskPlan' || !this.getGoingToState().includes( "app.riskmanagement" ) || this.getGoingToState().includes( "app.riskmanagement.rsklist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockRsk( this.getRecordLockedInCurrentSession() );
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeRskRecord();
                }
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockRsk( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn() && this.notificationServic) {
                    this.unsubscribeRskRecord();
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    processToNextStatus(approvalOrLoginId) {
        this.requireGroupForProcess = false;
        let rsksn = this.domain.getRskRecord().rsksn;
        this.lockRsk(rsksn);
        let params = {
            "rsksn":             rsksn,
            "businessUnit":      this.userData.businessUnit,
            "conditions":        this.getListQueryConditions(),
            "approvalOrLoginId": approvalOrLoginId
        };
        this.riskManagementService.processToNextStatus(params).then(data => {
            if (data.validationFailed) {
                this.handleProcessValidationErrors(data.message);
            } else if (data.approvalOrLoginIdRequired) {
                this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getRskRecord().rskSupplier, this.domain.getRskRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                openPersonApprovalGroupModal( this, "SINGLE_LOGIN_OR_APPROVAL_GROUP", false, false, supplierRestObj);
            } else if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.saveDataCompleted(data.rskData, data.rskListRow, false);
                this.scope.$broadcast( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
                this.navigateToTabBasedOnStatus();
            }
            this.unlockRsk(rsksn);
        });
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId) {
        if (this.nextTaskAfterApprovalGroupFindFormClickOk == "PROCESS") {
            this.processToNextStatus(approvalOrLoginId);
            this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        }
    }

    navigateToTabBasedOnStatus() {
        if (this.getRskRecordToRead().rskStatus == "WA") {
            this.navigateToApproval();
        } else if (this.getRskRecordToRead().rskStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    handleProcessValidationErrors(message) {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, true);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];

        this.isUserAcceptedWarning(errorMessage, null); // only show prevent messages
    }

    isViewOnlyUIConfig() {
        return lodash.get(this, 'userData.menuAccessMap.RSKfrmRskType1124.accessType', null) != 'E';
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
        if (element.isCustomElement && element.isRequired  && this.isNullOrEmpty(this.customElementData[element.bindValue])) {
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
            if (key == 'rskPo') {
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
            if (key == 'rskPo') {
                warningMessage += this.getVariMessage("DO_YOU_WISH_TO_CONTINUE_PO_NUMBER_AND_LINE_AND_RELEASE_NOT_ON_FILE") + '\n';
            } else {
                let str = this.getVariMessage("DO_YOU_WISH_TO_CONTINUE_VALUE_IS_NOT_ON_FILE");
                warningMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return warningMessage;
    }

    isUserAcceptedWarning(errorMessage, warningMessage, doNotFocus) {
        if (!this.isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            return Promise.resolve(false);
        } else if (!this.isNullOrEmpty(warningMessage)) {
            return this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return Promise.resolve(true);
                } else {
                    if (!doNotFocus) {
                        this.doFocus();
                    }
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
            'rskSummary':           'RSK_SUMMARY',
            'rskPo':                'PO_NUMBER',
            'rskSupplier':          'SUPPLIER',
            'siteCode':             'SITE_CODE',
            'rskPn':                'PART_NUMBER',
            'rskProgramcode':       'PROGRAM_CODE',
            'rskProject':           'PROJECT',
            'rskContract':          'CONTRACT',
            'customerNumber':       'CUSTOMER',
            'owner':                'OWNER',
            'dueDate':              'DATE_DUE',
            'category':             'CATEGORY_CODE',
            'riskAssessmentLevel':  'RISK_ASSESSMENT_LEVEL',
            'rskDocumentCompleted': 'RSKP_DOCUMENT_COMPLETE'
        };
    }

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

    checkCurrentPage(list) {
        let response = false;
        list.forEach(pageName => {
            if (this.$state.current.name.includes(pageName)) {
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
            angular.element('#documentReversalMess').modal('show');
        }
    }

    documentReversalClickRestore () {
        this.documentReversalComment = "";
    }

    documentReversalClickOk () {
        if (this.domain.getRskType() && this.domain.getRskType().rvrsCmntPrmpt === 'T'
                && this.domain.getRskType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.reverseCommentEditorInstance.focus();
                }, 0);
            });
            return;
        }
        angular.element('#documentReversalMess').modal('hide');
        this.reverseRskRecord();
    }

    getEditorConfigDocRev() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.documentReversalComment',
            "readOnly": 'false',
            "disabled": 'false'
        };
        editorConfig.onInitialized = (e) => {
            this.reverseCommentEditorInstance = e.component;
        };
        return editorConfig;
    }

    targetRskStatusForPage () {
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

    reverseRskRecord() {
        let params = {
            "rsksn":           this.domain.selectedRskListRow.rsksn,
            "businessUnit":    this.domain.selectedRskListRow.businessUnit ? this.domain.selectedRskListRow.businessUnit : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalRskStatus,
            "comments":        this.documentReversalComment,
            "conditions":      this.getListQueryConditions()
        };
        this.riskManagementService.reverseRskRecord(params).then( data => {
            if ( data.message ) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.rskData, data.rskListRow, false);
                this.scope.$broadcast( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
            }
        } );
    }

    canReassign() {
        return (
            this.domain.rskPwadmin && this.domain.rskPwadmin.alwReassign == 'T' &&
            this.domain.selectedRskListRow && this.domain.selectedRskListRow.rsksn > 0
        );
    }

    getDefaultContacts( rskRecord) {
        if ( rskRecord && rskRecord.rskSupplier ) {
            let params = {
                "supplier":     rskRecord.rskSupplier,
                "siteCode":     this.isNullOrEmpty( rskRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : rskRecord.siteCode,
                "businessUnit": rskRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessRsk').modal('show');
                } else {
                    if (data.data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignRskPrompt() {
        let rskRecord = this.domain.getRskRecord();
        let rskType = angular.copy(this.domain.rskData.rskType);
        if (!this.isNullOrEmpty(rskRecord.rsksn)) {
            this.lockRsk(rskRecord.rsksn).then(() => {
                if (this.getRecordLockedInCurrentSession() == rskRecord.rsksn) {
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, rskRecord.rskSupplier, rskRecord.siteCode, true, true, true);
                    setTimeout(() => {
                        angular.element('#reassignModel').modal('show');
                        openReassignModal(rskType, this, "RSK", this.domain.rskPwadmin.allowReassignEmailCc == 'T', supplierRestObj);
                    }, 0);
                }
            });
        }
    }

    reassignRsk(newWhoResp, reassignComntText, ccLoginId) {
        let rskRecord = this.domain.getRskRecord();
        if (!this.isNullOrEmpty(rskRecord.rskWhoResp) && rskRecord.rskWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessRsk').modal('show');
        } else if (!this.isNullOrEmpty(rskRecord.rsksn)) {
            let params = {
                "rsksn":               rskRecord.rsksn,
                "businessUnit":        rskRecord.businessUnit,
                "newRskWhoResp":       newWhoResp,
                "ccLoginId":           ccLoginId ? ccLoginId : "",
                "reassignCommentText": reassignComntText ? reassignComntText : null,
                "conditions":          this.getListQueryConditions()
            };
            this.riskManagementService.reassignRskRecord(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.rskData) {
                    let message = this.getVariMessage('RSK_REASSIGNED_TO') + " " + data.rskData.rskRecord.rskWhoResp;
                    this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.setRskData(data.rskData);
                    this.domain.setSelectedListRow(data.rskData.rskRecord);
                    this.domain.currentGridResults[this.domain.currentRskRecordIndex] = data.rskData.rskRecord;
                    this.domain.setHeaderInfo(data.rskData.rskRecord);
                }
                this.cancelReassignModal();
            });
        } else {
            this.cancelReassignModal();
        }
    }

    cancelReassignModal() {
        this.unlockRsk(this.domain.rskData.rskRecord.rsksn);
    }

    updateTaskPlanData () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rsksn":        this.domain.headerInfo.rsksn
        };
        let self = this;
        this.riskManagementService.getRskTaskPlanList( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if (data.message) {
                    self.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.headerInfo.taskPlanData = data.rskTaskPlanList ? data.rskTaskPlanList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1 ) : [];
                    self.domain.headerInfo.hasTaskPlan = self.domain.headerInfo.taskPlanData.length > 0;
                }
            } );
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