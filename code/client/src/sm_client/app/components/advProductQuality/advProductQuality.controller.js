// LINT_TAG 6795F61AF0F435C1E6FD16621A0981F3B0A5D131B2907A439FF31A5AF2C243B6

import $log from 'hlog';
import ComponentController from '../components.controller';
import lodash from 'lodash';

import { openDataSegmentFindForm } from '../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openPersonApprovalGroupModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openApqSubscriptionPrompt } from './apqSubscription/apqSubscription.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openApqStatusPresentationModal } from "./apqTaskPlan/apqStatusPresentationModal/apqStatusPresentationModal.controller";
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';

class AdvProductQualityController extends ComponentController {
    constructor ( name, dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super( name, dataService, $state, $q, $scope, advProductQualityDomain);
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.domain = advProductQualityDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.advProductQualityService = advProductQualityService;
        this.notificationService = notificationService;
        this.userData = this.dataService.getUser().getUserData();
        this.timeout = $timeout;
        this.BROADCAST_MESSAGES = {
            "CREATE_APQ":            'APQ_RECORD_CREATE',
            "SAVE_APQ":              'APQ_RECORD_SAVE',
            "APQ_RECORD_CHANGED":    'APQ_RECORD_CHANGED',
            "MAKE_SCREEN_VIEW_ONLY": "MAKE_SCREEN_VIEW_ONLY"
        };
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.APQfrmApqProcess1075.accessType') == 'E';
        this.findFormLoaded = {};
        this.getApqAuxiliaryData();
        this.subscribeForRecordLockNotification();
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createApqApprovalGroup method called in this class
        this.apqTypeToApqProcessReportList = null;
        this.apqProcessReportTypeList = null;
        this.domain.allAttachmentBarSettings = [];
        let self = this;
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(self);

        $scope.$on( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            self.updateTaskPlanData();
        } );
    }

    doesUserHasEditMenuAccessOnScreen() {
        return true && this.domain.userHasEditAccess; // TODO: tab wise access might be different
    }

    drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getApqRecord().apqWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        if ( this.isFromUIConfig ) {
            return;
        }
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getApqRecord().whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    isEditingRecord() {
        return (this.domain.isApqCreating || this.domain.isApqUpdating);
    }

    allowPrev() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex > 0 );
    }

    allowNext() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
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

    isClsAssignedToUser(apqRecord, apqType) {
        return (apqType && apqType.restrictCls && apqType.restrictCls == "T" &&
         apqRecord && apqRecord.apqWhoResp &&
         !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, apqRecord.apqWhoResp, this.enums.MODULE_NAME.APQ));
    }

    saveOrCancelEnabled() {
        return this.isEditingRecord();
    }

    prevRecord () {
        this.navigateApqRecord ( -1 );
    }

    nextRecord () {
        this.navigateApqRecord ( 1 );
    }

    firstRecord () {
        this.navigateApqRecord ( 0 );
    }

    lastRecord () {
        this.navigateApqRecord( this.domain.currentGridResults.length );
    }

    createApqRecord() {
        this.apqTypeListGridContainer = this.enums.SELECT_APQ_TYPE_LIST_GRID_CONTAINER;
        this.apqTypeListConfigGenericName = this.enums.SELECT_APQ_TYPE_LIST_GRID_GENERIC_NAME;
        this.apqTypeListGridConfig = this.getApqTypeListGrid();
        this.advProductQualityService.getApqTypesToCreate().then( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.apqTypeListGridData = data.apqTypeList;
                if (data.apqTypeList && data.apqTypeList.length > 0) {
                    this.showApqTypeModal();
                } else {
                    this.messageDialogBoxService.show(this.vari[0].NO_VALID_APQ_TYPES, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    getApqTypeListGrid () {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.advProductQualityService.getApqTypeListGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.apqTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.apqTypeListGridData && this.apqTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( 0 );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.apqTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.apqTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.jQueryEvent.key );
            if (e.jQueryEvent.key == 'Enter') {
                e.handled = true;
                this.apqTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.apqTypeListGridContainer, this.apqTypeListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.apqTypeListGridContainer, this.apqTypeListConfigGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    getEmptyApqData() {
        return {
            "apqRecord":      {},
            "apqType":        {},
            "additionalInfo": {
                "partDescription": null
            },
            "isApqViewOnly": true
        };
    }

    apqTypeSelectOKClick () {
        if (this.isNullOrEmpty(this.apqTypeSelect)) {
            return;
        }
        let apqType = this.apqTypeSelect;
        let apqData = this.getEmptyApqData();
        apqData.apqRecord = this.getNewApqRecord(apqType);
        apqData.apqType = apqType;
        apqData.isApqViewOnly = false;
        this.setOriginalCurrentApqRecord(this.domain.selectedApqListRow);
        this.domain.selectedApqListRow = {};
        this.setDomainFlagsForApqCreation();
        this.setApqDataInScreen(apqData);
        this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_APQ);
    }

    getNewApqRecord(apqType) {
        let newApqRecord = {
            "revision":     1,
            "apqStatus":    'NEW',
            "whoModified":  '',
            "apqWhoResp":   this.userData.loginId,
            "apqSupplier":  this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "apqnumber":    apqType ? apqType.type + '-NEW' : 'APQ-NEW',
            "apqRev":       'A',
            "apqType":      apqType ? apqType.type : null,
            "typeRev":      apqType ? apqType.typeRev : null
        };
        return newApqRecord;
    }

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage = null) {
        if (this.objectIsEmpty(stateParams) && this.$state.current.name.includes('app.advproductquality.apqidentification')) {
            if (alternateBroadcastMessage) {
                this.scope.$broadcast( alternateBroadcastMessage );
            }
        } else {
            this.$state.go( 'app.advproductquality.apqidentification', stateParams );
        }
    }

    navigateToProcessing() {
        this.$state.go('app.advproductquality.apqprocessing');
    }

    navigateToApproval() {
        this.$state.go('app.advproductquality.apqapprovals');
    }

    navigateToClosure() {
        this.$state.go('app.advproductquality.apqclosure');
    }

    showApqTypeModal() {
        angular.element( '#apqTypeSelectId' ).modal( 'show' );
    }

    hideApqTypeModal() {
        angular.element( '#apqTypeSelectId' ).modal( 'hide' );
    }

    setDomainFlagsForApqCreation() {
        this.domain.setIsApqCreating(true);
        this.domain.setIsApqUpdating(false);
    }

    setOriginalCurrentApqRecord() {
        let currentSelectedRow = angular.copy(this.domain.selectedApqListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    deleteApqRecord() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord () {
        let params = {
            "apqsn":        this.domain.selectedApqListRow.apqsn,
            "businessUnit": this.domain.selectedApqListRow.businessUnit ? this.domain.selectedApqListRow.businessUnit : this.userData.businessUnit,
        };
        this.dataService.deleteApq(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                    this.$state.go("app.advproductquality.apqlist");
                }
            }
        });
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast( this.BROADCAST_MESSAGES.SAVE_APQ );
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.setIsApqCreating(false);
            this.domain.setIsApqUpdating(false);
            if (!this.objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setApqDataInScreen(this.getEmptyApqData());
                this.$state.go('app.advproductquality.apqlist');
            }
        });
    }

    allowPrintReport() {
        //ToDo
        return true;
    }

    openReportModal() {
        this.processReport = {
            'reportOption':            'selectedCurApq',
            'printRelatedAttachments': false,
            'headerImage':             true,
            'includeTaskPlanning':     true,
        };
        this.apqReportOptionChanged();
        angular.element('#processReport').modal('show');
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
        this.getApqReportTypeByBU().then(()=> {
            if (this.apqTypeToApqProcessReportList == null || this.apqTypeToApqProcessReportList.length < 1) {
                let params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.advProductQualityService.getApqTypeToRptTypeRelList(params).then(data => {
                    console.log(data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    downloadReport (reportType) {
        angular.element('#processReport').modal('hide');
        downloadFileFromServer('PUT', 'apq/apqProcessReport', this.prepParamsForReport());
    }

    prepParamsForReport() {
        let params = {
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
            params.apqsn = this.apqsn;
        } else {
            params.apqsnList = this.domain.originalApqGridData.map(item => item.apqsn);
        }
        params.apqsn = this.apqsn;
        return params;
    }

    navigateApqRecord ( indexMove ) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectApqGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectApqGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectApqGridRow( this.domain.currentApqRecordIndex + indexMove );
            }
        }
    }

    selectApqGridRow ( index ) {
        if ( index > -1 ) {
            if ( this.domain.getApqRecord() && this.domain.getApqRecord().apqsn > 0 ) {
                // todo
                // this.unlockApq( this.domain.getApqRecord().apqsn );
            }

            this.domain.currentApqRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentApqRecordIndex] );
        }
    }

    cleanUpForPreviousRecord() {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockApq(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeApqRecord();
    }

    setCurrentRecord ( record ) {
        this.cleanUpForPreviousRecord();
        this.domain.selectedApqListRow = record;
        this.setOriginalCurrentApqRecord(this.domain.selectedApqListRow);
        this.domain.currentApqRecordIndex = this.domain.currentGridResults.indexOf(record);
        this.domain.setApqData({});
        if (this.changeSelectedRow) {
            this.changeSelectedRow(false);
        }
        return this.getApqData( record )
            .then( data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.apqRecord ) {
                    this.setApqDataInScreen(data);
                    this.scope.$broadcast( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED );
                }
            } );
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    getApqData(record) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        record.apqsn,
        };
        return this.advProductQualityService.getApqData( params );
    }

    getApqAuxiliaryData () {
        if (this.objectIsEmpty(this.domain.apqPwadmin)) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.advProductQualityService.getApqAuxiliaryData(params)
                .then(data => {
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

    subscriptionEnabled () {
        return this.domain.getApqRecord() && this.domain.getApqRecord().apqsn && this.domain.apqPwadmin && (this.domain.apqPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.apqPwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPromp() {
        this.findFormLoaded.subscriptionPrompt = true;
        let params = {
            "apqsn":                  this.domain.getApqRecord().apqsn,
            "allowSubscribeOwnLogin": this.domain.apqPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": this.domain.apqPwadmin.allowSubscribeAllLogin,
            "supplier":               this.domain.getApqRecord().apqSupplier,
            "siteCode":               this.domain.getApqRecord().siteCode,
            "supplierRestricted":     this.domain.supplierRestrictionObj.supplierRestricted
        };
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openApqSubscriptionPrompt(params);
        }, 0);
    }

    getApqRecordToRead() {
        return lodash.cloneDeep(this.domain.getApqRecord());
    }

    doFocus() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    getAllDateFieldsOfApqRecord() {
        return [ 'apqDateCreat', 'dateModified', 'dueDate', 'apqExtension', 'dateRiskCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (apqRecord) {
        if (apqRecord) {
            let allDateFields = this.getAllDateFieldsOfApqRecord();
            allDateFields.forEach(dateField => {
                apqRecord[dateField] = apqRecord[dateField] ? this.frmtDateDetailedToDate(apqRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (apqRecord) {
        if (apqRecord) {
            let allDateFields = this.getAllDateFieldsOfApqRecord();
            allDateFields.forEach(dateField => {
                apqRecord[dateField] = apqRecord[dateField] ? this.frmtDateToDate(apqRecord[dateField]) : null;
            });
        }
    }

    resetApqRecordTextAttachmentEditFlags(apqRecord) {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isRiskAttachmentRevised" ];
        textAttachmentEditFlags.forEach(flagName => apqRecord[flagName] = 'F');
    }

    dataModified(lockRecord = true) {
        this.domain.setIsApqUpdating(true);
        if (lockRecord && !this.domain.isApqCreating) {
            this.lockApq(this.domain.getApqRecord().apqsn);
        }
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from APQ Type setup*/
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "APQ"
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
                    this.updateApqType(this);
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
                this.updateApqType(this);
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
            "moduleType":          "APQ",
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
        let moduleFk = this.domain.getApqType() ? this.domain.getApqType().apqTypePk : 0;
        let moduleRev = this.domain.getApqType() ? this.domain.getApqType().typeRev : 0;
        let moduleSn = 0;
        let params = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "APQ",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.advProductQualityService.getAllCustomElements(params).then(data => {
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
    loadCustomElementsData(apqRecord) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if (apqRecord && apqRecord.apqsn && elementIdList.length > 0) {
            let params = {
                "elementIdList": elementIdList,
                "apqsn":         apqRecord.apqsn,
                "screenName":    this.name,
                "businessUnit":  apqRecord.businessUnit
            };
            return this.advProductQualityService.getSavedCustomElementDataForApq( params ).then( data => {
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
                                this.customElementData[ dataFromDb[i].elementId ] = this.frmtDateDetailedToDate( dataFromDb[i].dateValue );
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
            "moduleType":   'APQ',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.advProductQualityService.getMemoText( params ).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (apqRecord) {
        let dataToSave = this.createCustomElemenetDataDto();
        return this.$q((resolve, reject) => {
            if (apqRecord && apqRecord.apqsn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "apqsn":              apqRecord.apqsn,
                    "screenName":         this.name
                };
                this.advProductQualityService.saveCustomElementDataForApq(params).then(data => {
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
        let moduleFk = this.domain.getApqType() ? this.domain.getApqType().apqTypePk : 0;
        let moduleRev = this.domain.getApqType() ? this.domain.getApqType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "APQ",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.advProductQualityService.updateRecordsToElementsRelation(params).then(data => {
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
        this.domain.currentApqRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(apqListRow) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (this.objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, apqListRow);
        let matchFunction = (apqRec1, apqRec2) =>  apqRec1.apqsn == apqRec2.apqsn && apqRec1.businessUnit == apqRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), apqListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), apqListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    setApqDataInScreen(apqData) {
        if (apqData) {
            this.domain.setApqData(apqData);
            this.domain.setApqRecord({ ...this.domain.getApqRecord(), ...this.domain.getApqRecordAdditionalInfo() });
            this.formatStringToDate(this.domain.getApqRecord());
            this.resetApqRecordTextAttachmentEditFlags(this.domain.getApqRecord());
            this.domain.setHeaderInfo(this.domain.getApqRecord());
            if (apqData.isApqViewOnly) {
                this.makeScreenViewOnly();
            }
            this.scope.$broadcast( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED );
        } else {
            this.setApqDataInScreen(this.getEmptyApqData());
        }
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsApqRecordViewOnly(true);
        this.scope.$broadcast(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY);
    }

    saveDataCompleted(apqData, apqListRow, insertNewRecord, unlock = true) {
        if (unlock) {
            this.unlockApq(this.domain.getApqRecord().apqsn, true);
        }
        this.resetEditFlags();
        if (!this.objectIsEmpty(apqData)) {
            this.setApqDataInScreen(apqData);
        }
        if (!this.objectIsEmpty(apqListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(apqListRow);
            }
            this.updateSelectedListRow(apqListRow);
        }
    }

    resetEditFlags() {
        this.domain.setIsApqCreating(false);
        this.domain.setIsApqUpdating(false);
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

    setCurrentGridRecords(recordList) {
        this.domain.currentGridResults = recordList;
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    // #Record Lock

    shouldCheckRecordLockInThisScreen() {
        return this.name != 'advproductquality' && this.getCurrentRecordSn() > 0;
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
                        this.subscribeApqRecord();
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
            "moduleCode":   "APQ"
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
                        return this.updateRecordLockWithNewSession("APQ", lockSn);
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
            this.setScreenViewOnly(true);
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "APQ", {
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

    lockApq ( lockSn ) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                cleanUpPromise = this.unlockApq(this.getRecordLockedInCurrentSession(), true);
            }
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "APQ",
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

    unlockApq ( lockSn, cleanup ) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "APQ"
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

    getSubscriptionTokenForCurrentApqRecord(apqsn) {
        if (!apqsn) {
            apqsn = this.getCurrentRecordSn();
        }
        return "APQ" + apqsn + this.userData.businessUnit;
    }

    getCurrentRecordSn() {
        return lodash.get(this, "domain.selectedApqListRow.apqsn", 0);
    }

    isScreenReadOnly() {
        return !this.doesUserHasEditMenuAccessOnScreen() || this.objectIsEmpty(this.domain.apqData) || this.domain.isApqRecordViewOnly();
    }

    unsubscribeApqRecord() {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(apqsn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentApqRecord(apqsn), this);
            });
        }
    }

    subscribeApqRecord() {
        if (this.notificationService) {
            this.unsubscribeApqRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentApqRecord(), this);
            this.domain.subscribedRecords.push(this.getCurrentRecordSn());
        }
    }

    // TODO:

    isGoingToIdentificationToCreate() {
        return this.getGoingToState().includes( "app.advproductquality.apqidentification") && this.domain.isApqCreating;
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
                        if (this.name != "advproductquality") {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( ( this.name == 'apqTaskPlan' || !this.getGoingToState().includes( "app.advproductquality" ) || this.getGoingToState().includes( "app.advproductquality.apqlist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockApq( this.getRecordLockedInCurrentSession() );
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeApqRecord();
                }
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockApq( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn() && this.notificationServic) {
                    this.unsubscribeApqRecord();
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    processToNextStatus(approvalOrLoginId) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.requireGroupForProcess = false;
            let apqsn = this.domain.getApqRecord().apqsn;
            this.lockApq(apqsn);
            let params = {
                "apqsn":             apqsn,
                "businessUnit":      this.userData.businessUnit,
                "conditions":        this.getListQueryConditions(),
                "approvalOrLoginId": approvalOrLoginId
            };
            this.advProductQualityService.processToNextStatus(params).then(data => {
                if (data.validationFailed) {
                    this.handleProcessValidationErrors(data.message);
                } else if (data.approvalOrLoginIdRequired) {
                    this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getApqRecord().apqSupplier, this.domain.getApqRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                    openPersonApprovalGroupModal( this, "SINGLE_LOGIN_OR_APPROVAL_GROUP", false, false, supplierRestObj);
                } else if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.saveDataCompleted(data.apqData, data.apqListRow, false);
                    this.scope.$broadcast( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED );
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockApq(apqsn);
            });
        });
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId) {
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

    handleProcessValidationErrors(message) {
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
            'apqSummary':           'APQ_SUMMARY',
            'apqPo':                'PO_NUMBER',
            'apqSupplier':          'SUPPLIER',
            'siteCode':             'SITE_CODE',
            'apqPn':                'PART_NUMBER',
            'apqProgramcode':       'PROGRAM_CODE',
            'apqProject':           'PROJECT',
            'apqContract':          'CONTRACT',
            'customerNumber':       'CUSTOMER',
            'owner':                'OWNER',
            'dueDate':              'DATE_DUE',
            'category':             'CATEGORY_CODE',
            'riskAssessmentLevel':  'RISK_ASSESSMENT_LEVEL',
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
        let tabList = [ 'list', 'actionhistory', 'closure', 'approvals', 'processing' ];

        if (this.domain.apqPwadmin.alwRvrsRvsOther === 'T' && row.apqStatus === 'WCL' && !this.checkCurrentPage(tabList.splice(0, 3))) {
            return true;
        }
        if (this.domain.apqPwadmin.alwRvrsRvsOther === 'T' && row.apqStatus === 'WA' && !this.checkCurrentPage(tabList.splice(0, 4))) {
            return true;
        }
        if (this.domain.apqPwadmin.alwRvrsRvsOther === 'T' && row.apqStatus === 'WP'  && !this.checkCurrentPage(tabList)) {
            return true;
        }
        if ( this.domain.apqPwadmin.alwRvrsRvsCls === 'T' && row.apqStatus === 'CLS' &&
                !this.checkCurrentPage(tabList.splice(0, 2)) &&
                this.domain.getApqType() && this.domain.getApqType().alwRvrsFromCls === 'T' ) {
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
        this.documentReversalApqStatus = this.targetApqStatusForPage();
        if (this.documentReversalApqStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getApqType() && this.domain.getApqType().rvrsCmntPrmpt === 'T';
            angular.element('#documentReversalMess').modal('show');
        }
    }

    documentReversalClickRestore () {
        this.documentReversalComment = "";
    }

    documentReversalClickOk () {
        if (this.domain.getApqType() && this.domain.getApqType().rvrsCmntPrmpt === 'T'
                && this.domain.getApqType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.reverseCommentEditorInstance.focus();
                }, 0);
            });
            return;
        }
        angular.element('#documentReversalMess').modal('hide');
        this.reverseApqRecord();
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

    targetApqStatusForPage () {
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

    reverseApqRecord() {
        let params = {
            "apqsn":           this.domain.selectedApqListRow.apqsn,
            "businessUnit":    this.domain.selectedApqListRow.businessUnit ? this.domain.selectedApqListRow.businessUnit : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalApqStatus,
            "comments":        this.documentReversalComment,
            "conditions":      this.getListQueryConditions()
        };
        this.advProductQualityService.reverseApqRecord(params).then( data => {
            if ( data.message ) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.apqData, data.apqListRow, false);
                this.scope.$broadcast( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED );
            }
        } );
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
            this.domain.getApqType() && this.domain.getApqType().limitReassignToAuthor && ( this.domain.getApqType().limitReassignToAuthor != "T" ||
             (this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.domain.getApqRecord().apqInspector, this.enums.MODULE_NAME.APQ)) )
        );
    }

    getDefaultContacts( apqRecord) {
        if ( apqRecord && apqRecord.apqSupplier ) {
            let params = {
                "supplier":     apqRecord.apqSupplier,
                "siteCode":     this.isNullOrEmpty( apqRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : apqRecord.siteCode,
                "businessUnit": apqRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessApq').modal('show');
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

    reassignApqPrompt() {
        let apqRecord = this.domain.getApqRecord();
        let apqType = angular.copy(this.domain.apqData.apqType);
        if (!this.isNullOrEmpty(apqRecord.apqsn)) {
            this.lockApq(apqRecord.apqsn).then(() => {
                if (this.getRecordLockedInCurrentSession() == apqRecord.apqsn) {
                    this.reassignmentSupplier = apqRecord.apqSupplier;
                    this.reassignmentSiteCode = apqRecord.siteCode;        
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, apqRecord.apqSupplier, apqRecord.siteCode, true, true, true);
                    setTimeout(() => {
                        angular.element('#reassignModel').modal('show');
                        openReassignModal(apqType, this, "APQ", this.domain.apqPwadmin.allowReassignEmailCc == 'T', supplierRestObj);
                    }, 0);
                }
            });
        }
    }

    reassignApq(newWhoResp, reassignComntText, ccLoginId) {
        let apqRecord = this.domain.getApqRecord();
        if (!this.isNullOrEmpty(apqRecord.apqWhoResp) && apqRecord.apqWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessApq').modal('show');
            this.cancelReassignModal();
        } else if (!this.isNullOrEmpty(apqRecord.apqsn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   apqRecord.apqSupplier,
                "siteCode":                   apqRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };

            this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessApq').modal('show');
                    this.cancelReassignModal();
                } else if (!data.data.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    angular.element('#warningMessApq').modal('show');
                    this.cancelReassignModal();
                } else {
                    let params = {
                        "apqsn":               apqRecord.apqsn,
                        "businessUnit":        apqRecord.businessUnit,
                        "newApqWhoResp":       newWhoResp,
                        "ccLoginId":           ccLoginId ? ccLoginId : "",
                        "reassignCommentText": reassignComntText ? reassignComntText : null,
                        "conditions":          this.getListQueryConditions()
                    };
                    this.advProductQualityService.reassignApqRecord(params).then(data => {
                        if (data.message) {
                            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data.apqData) {
                            let message = this.vari[0].APQ_REASSIGNED_TO + " " + data.apqData.apqRecord.apqWhoResp;
                            this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.setApqData(data.apqData);
                            this.domain.setSelectedListRow(data.apqData.apqRecord);
                            this.domain.currentGridResults[this.domain.currentApqRecordIndex] = data.apqData.apqRecord;
                            this.domain.setHeaderInfo(data.apqData.apqRecord);
                            this.scope.$broadcast( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED );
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
        this.unlockApq(this.domain.apqData.apqRecord.apqsn);
    }

    updateTaskPlanData () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        this.domain.headerInfo.apqsn
        };
        let self = this;
        this.advProductQualityService.getApqTaskPlanList( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if (data.message) {
                    self.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.headerInfo.taskPlanData = data.apqTaskPlanList ? data.apqTaskPlanList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1 ) : [];
                    self.domain.headerInfo.hasTaskPlan = self.domain.headerInfo.taskPlanData.length > 0;
                }
            } );
    }

    openPresentationModal() {
        openApqStatusPresentationModal(this.domain.headerInfo.taskPlanData, this.domain.headerInfo);
    }

    getApqReportTypeByBU() {
        var deferred = this.$q.defer();
        if (this.apqProcessReportTypeList == null || this.apqProcessReportTypeList.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.advProductQualityService.getApqProcessReportTypeList(params).then(data => {
                console.log(data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    deferred.reject();
                } else {
                    let tempApqProcessTypeList = [];
                    if (data.apqProcessReportList) {
                        tempApqProcessTypeList = data.apqProcessReportList.sort((a, b) => a.apqRptTypeOrder - b.apqRptTypeOrder);
                    }
                    this.apqProcessReportTypeList = tempApqProcessTypeList;
                    deferred.resolve();
                }
            });
        } else {
            deferred.resolve();
        }

        return deferred.promise;
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
        }
    }
}

export default AdvProductQualityController;
