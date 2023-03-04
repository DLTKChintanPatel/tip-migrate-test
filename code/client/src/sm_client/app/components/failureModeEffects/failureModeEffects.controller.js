// LINT_TAG 91DED74471E40E52D58D1411777AE453ACB53D814644EDDEE3D93811612E6D11

import $log from 'hlog';
import ComponentController from '../components.controller';
import lodash from 'lodash';

import { openDataSegmentFindForm } from '../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openPersonApprovalGroupModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openFmeSubscriptionPrompt } from './fmeSubscription/fmeSubscription.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';

class FailureModeEffectsController extends ComponentController {
    constructor ( name, dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super( name, dataService, $state, $q, $scope, failureModeEffectsDomain);
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.domain = failureModeEffectsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.failureModeEffectsService = failureModeEffectsService;
        this.userData = this.dataService.getUser().getUserData();
        this.timeout = $timeout;
        this.fmeTypeListGridContainer = this.enums.SELECT_FME_TYPE_LIST_GRID_CONTAINER;
        this.fmeTypeListConfigGenericName = this.enums.SELECT_FME_TYPE_LIST_GRID_GENERIC_NAME;
        this.fmeTypeListGridConfig = this.getFmeTypeListGrid();
        this.domain.allAttachmentBarSettings = [];
        this.BROADCAST_MESSAGES = {
            "CREATE_FME":                       'FME_RECORD_CREATE',
            "SAVE_FME":                         'FME_RECORD_SAVE',
            "FME_RECORD_CHANGED":               'FME_RECORD_CHANGED',
            "MAKE_SCREEN_VIEW_ONLY":            'MAKE_SCREEN_VIEW_ONLY',
            "HANDLE_PROCESS_VALIDATION_ERRORS": 'HANDLE_PROCESS_VALIDATION_ERRORS',
            "PROCESS_TO_NEXT_STATUS":           'PROCESS_TO_NEXT_STATUS',
            "VALIDATE_REQUIRED_CUSTOM_FIELDS":  'VALIDATE_REQUIRED_CUSTOM_FIELDS',
            "CUSTOM_FIELDS_VALIDATION_SUCCESS": 'CUSTOM_FIELDS_VALIDATION_SUCCESS'
        };
        let menuAccess = this.getMenuAccess('FMEfrmFmeProcess');
        if (menuAccess != 'N') {
            this.domain.userHasEditAccess = menuAccess.accessType == 'E';
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.userHasEditAccess = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.$state.go('error', { "data": this.warningMessage });
        }
        this.findFormLoaded = {};
        this.getFmeAuxiliaryData();
        this.subscribeForRecordLockNotification();
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createFmeApprovalGroup method called in this class
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        $scope.$on(this.BROADCAST_MESSAGES.HANDLE_PROCESS_VALIDATION_ERRORS, (event, args) => {
            if (this.name != 'failuremodeeffects') {
                this.handleProcessValidationErrors(args.approvalOrLoginId, args.message);
            }
        });

        $scope.$on(this.BROADCAST_MESSAGES.PROCESS_TO_NEXT_STATUS, (event, args) => {
            if (this.name == 'failuremodeeffects') {
                this.actuallyProcessToNextStatus(args.approvalOrLoginId, args.userAcceptedAllWarnings);
            }
        });

        $scope.$on(this.BROADCAST_MESSAGES.CUSTOM_FIELDS_VALIDATION_SUCCESS, (event, args) => {
            if (this.name == 'failuremodeeffects') {
                this.actuallyProcessToNextStatus(args.approvalOrLoginId, false);
            }
        });
    }

    doesUserHasEditMenuAccessOnScreen() {
        return true && this.domain.userHasEditAccess; // TODO: tab wise access might be different
    }

    drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getFmeRecord().fmeWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        if (this.isFromUIConfig) {
            return;
        }
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getFmeRecord().whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    isEditingRecord() {
        return (this.domain.isFmeCreating || this.domain.isFmeUpdating);
    }

    isInFmeTaskPlan () {
        return this.$state.current.name == 'app.failuremodeeffects.fmetaskplan';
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
        this.failureModeEffectsService.getFmeTypesToCreate().then( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.fmeTypeListGridData = data.fmeTypeList.sort((fmeType1, fmeType2) => this.compareNumericIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
            }
        });
        this.showFmeTypeModal();
    }

    getFmeTypeListGrid () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.failureModeEffectsService.getFmeTypeListGridColumns( self.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (self.fmeTypeListGridData && self.fmeTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( 0 );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                self.fmeTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    self.fmeTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.jQueryEvent.key );
            if (e.jQueryEvent.key == 'Enter') {
                e.handled = true;
                self.fmeTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.fmeTypeListGridContainer, self.fmeTypeListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, self, self.fmeTypeListGridContainer, self.fmeTypeListConfigGenericName, self.gridConfigList, self.vari[0] );

        return gridConfig;
    }

    getEmptyFmeData() {
        return {
            "fmeRecord":      {},
            "fmeType":        {},
            "additionalInfo": {
                "partDescription": null
            },
            "isFmeViewOnly": true
        };
    }

    fmeTypeSelectOKClick () {
        if (this.isNullOrEmpty(this.fmeTypeSelect)) {
            return;
        }
        angular.element('#fmeTypeSelectId').modal('hide');
        let fmeType = this.fmeTypeSelect;
        let fmeData = this.getEmptyFmeData();
        fmeData.fmeRecord = this.getNewFmeRecord(fmeType);
        fmeData.fmeType = fmeType;
        fmeData.isFmeViewOnly = false;
        this.setOriginalCurrentFmeRecord(this.domain.selectedFmeListRow);
        this.domain.selectedFmeListRow = {};
        this.setDomainFlagsForFmeCreation();
        this.setFmeDataInScreen(fmeData);
        this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_FME);
    }

    getNewFmeRecord(fmeType) {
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

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage = null) {
        if (this.objectIsEmpty(stateParams) && this.$state.current.name.includes('app.failuremodeeffects.fmeidentification')) {
            if (alternateBroadcastMessage) {
                this.scope.$broadcast( alternateBroadcastMessage );
            }
        } else {
            this.$state.go( 'app.failuremodeeffects.fmeidentification', stateParams );
        }
    }

    navigateToProcessing() {
        this.$state.go('app.failuremodeeffects.fmeprocessing');
    }

    navigateToApproval() {
        this.$state.go('app.failuremodeeffects.fmeapprovals');
    }

    navigateToClosure() {
        this.$state.go('app.failuremodeeffects.fmeclosure');
    }

    showFmeTypeModal() {
        angular.element( '#fmeTypeSelectId' ).modal( 'show' );
    }

    hideFmeTypeModal() {
        angular.element( '#fmeTypeSelectId' ).modal( 'hide' );
    }

    setDomainFlagsForFmeCreation() {
        this.domain.setIsFmeCreating(true);
        this.domain.setIsFmeUpdating(false);
    }

    setOriginalCurrentFmeRecord() {
        let currentSelectedRow = angular.copy(this.domain.selectedFmeListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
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
        this.dataService.deleteFme(params).then(result => result.data).then(data => {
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
                    this.$state.go("app.failuremodeeffects.fmelist");
                }
            }
        });
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast( this.BROADCAST_MESSAGES.SAVE_FME );
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.setIsFmeCreating(false);
            this.domain.setIsFmeUpdating(false);
            if (!this.objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setFmeDataInScreen(this.getEmptyFmeData());
                this.$state.go('app.failuremodeeffects.fmelist');
            }
        });
    }

    allowPrintReport() {
        //ToDo
        return true;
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
        angular.element('#processReport').modal('show');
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
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.failureModeEffectsService.getFmeProcessReportTypeList(params).then(data => {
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
                this.failureModeEffectsService.getFmeTypeToRptTypeRelList(params).then(data => {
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
        angular.element('#processReport').modal('hide');
        downloadFileFromServer('PUT', 'fme/fmeProcessReport', this.prepParamsForReport());
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'reportBusinessUnit': this.fmeProcessReport.businessUnit,
            'businessUnit':       this.userData.businessUnit
        };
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

    navigateFmeRecord ( indexMove ) {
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

    selectFmeGridRow ( index ) {
        if ( index > -1 ) {
            if ( this.domain.getFmeRecord() && this.domain.getFmeRecord().fmesn > 0 ) {
                // todo
                // this.unlockFme( this.domain.getFmeRecord().fmesn );
            }

            this.domain.currentFmeRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentFmeRecordIndex] );
        }
    }

    cleanUpForPreviousRecord() {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockFme(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeFmeRecord();
    }

    setCurrentRecord ( record ) {
        this.cleanUpForPreviousRecord();
        this.domain.selectedFmeListRow = record;
        this.setOriginalCurrentFmeRecord(this.domain.selectedFmeListRow);
        this.domain.currentFmeRecordIndex = this.domain.currentGridResults.indexOf(record);
        this.domain.setFmeData({});
        this.getFmeData( record )
            .then( data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.fmeRecord ) {
                    this.setFmeDataInScreen(data);
                    this.scope.$broadcast( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED );
                }
            } );
        if (this.changeSelectedRow) {
            this.changeSelectedRow(false);
        }
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    getFmeData(record) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "fmesn":        record.fmesn,
        };
        return this.failureModeEffectsService.getFmeData( params );
    }

    getFmeAuxiliaryData () {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.failureModeEffectsService.getFmeAuxiliaryData(params).then(data => {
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
        this.findFormLoaded.subscriptionPrompt = true;
        let params = {
            "fmesn":                  this.domain.getFmeRecord().fmesn,
            "allowSubscribeOwnLogin": this.domain.fmePwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": this.domain.fmePwadmin.allowSubscribeAllLogin,
            "supplier":               this.domain.getFmeRecord().fmeSupplier,
            "siteCode":               this.domain.getFmeRecord().siteCode,
            "supplierRestricted":     this.domain.supplierRestrictionObj.supplierRestricted
        };
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openFmeSubscriptionPrompt(params);
        }, 0);
    }

    getFmeRecordToRead() {
        return lodash.cloneDeep(this.domain.getFmeRecord());
    }

    doFocus() {
        let focusId = this.focusId;
        this.focusId = "";
        if (focusId) {
            this.timeout(() => {
                $('#' + focusId).focus();
            }, 0);
        }
    }

    getAllDateFieldsOfFmeRecord() {
        return [ 'fmeDateCreat', 'dateModified', 'dueDate', 'fmeExtension', 'dateRiskCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (fmeRecord) {
        if (fmeRecord) {
            let allDateFields = this.getAllDateFieldsOfFmeRecord();
            allDateFields.forEach(dateField => {
                fmeRecord[dateField] = fmeRecord[dateField] ? this.frmtDateDetailedToDate(fmeRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (fmeRecord) {
        if (fmeRecord) {
            let allDateFields = this.getAllDateFieldsOfFmeRecord();
            allDateFields.forEach(dateField => {
                fmeRecord[dateField] = fmeRecord[dateField] ? this.frmtDateToDate(fmeRecord[dateField]) : null;
            });
        }
    }

    resetFmeRecordTextAttachmentEditFlags(fmeRecord) {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isRiskAttachmentRevised" ];
        textAttachmentEditFlags.forEach(flagName => fmeRecord[flagName] = 'F');
    }

    dataModified(lockRecord = true) {
        this.domain.setIsFmeUpdating(true);
        if (lockRecord && !this.domain.isFmeCreating) {
            this.lockFme(this.domain.getFmeRecord().fmesn);
        }
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from FME Type setup*/
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "FME"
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
                    this.updateFmeType(this);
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
                this.updateFmeType(this);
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
            "moduleType":          "FME",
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
        let moduleFk = this.domain.getFmeType() ? this.domain.getFmeType().fmeTypePk : 0;
        let moduleRev = this.domain.getFmeType() ? this.domain.getFmeType().typeRev : 0;
        let moduleSn = 0;
        let params = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "FME",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.failureModeEffectsService.getAllCustomElements(params).then(data => {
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
    loadCustomElementsData(fmeRecord) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if (fmeRecord && fmeRecord.fmesn && elementIdList.length > 0) {
            let params = {
                "elementIdList": elementIdList,
                "fmesn":         fmeRecord.fmesn,
                "screenName":    this.name,
                "businessUnit":  fmeRecord.businessUnit
            };
            return this.failureModeEffectsService.getSavedCustomElementDataForFme( params ).then( data => {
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
            "moduleType":   'FME',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.failureModeEffectsService.getMemoText( params ).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (fmeRecord) {
        let dataToSave = this.createCustomElemenetDataDto();
        return this.$q((resolve, reject) => {
            if (fmeRecord && fmeRecord.fmesn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "fmesn":              fmeRecord.fmesn,
                    "screenName":         this.name
                };
                this.failureModeEffectsService.saveCustomElementDataForFme(params).then(data => {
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
        let moduleFk = this.domain.getFmeType() ? this.domain.getFmeType().fmeTypePk : 0;
        let moduleRev = this.domain.getFmeType() ? this.domain.getFmeType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "FME",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.failureModeEffectsService.updateRecordsToElementsRelation(params).then(data => {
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
        this.domain.currentFmeRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(fmeListRow) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (this.objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, fmeListRow);
        let matchFunction = (fmeRec1, fmeRec2) =>  fmeRec1.fmesn == fmeRec2.fmesn && fmeRec1.businessUnit == fmeRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), fmeListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), fmeListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    setFmeDataInScreen(fmeData) {
        if (fmeData) {
            this.domain.setFmeData(fmeData);
            this.domain.setFmeRecord({ ...this.domain.getFmeRecord(), ...this.domain.getFmeRecordAdditionalInfo() });
            this.formatStringToDate(this.domain.getFmeRecord());
            this.resetFmeRecordTextAttachmentEditFlags(this.domain.getFmeRecord());
            this.domain.setHeaderInfo(this.domain.getFmeRecord());
            if (fmeData.isFmeViewOnly) {
                this.makeScreenViewOnly();
            }
        } else {
            this.setFmeDataInScreen(this.getEmptyFmeData());
        }
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsFmeRecordViewOnly(true);
        this.scope.$broadcast(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY);
    }

    saveDataCompleted(fmeData, fmeListRow, insertNewRecord, unlock = true) {
        this.resetEditFlags();
        if (!this.objectIsEmpty(fmeData)) {
            this.setFmeDataInScreen(fmeData);
        }
        if (!this.objectIsEmpty(fmeListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(fmeListRow);
            }
            this.updateSelectedListRow(fmeListRow);
        }
        if (unlock) {
            this.unlockFme(this.domain.getFmeRecord().fmesn, true);
        }
    }

    resetEditFlags() {
        this.domain.setIsFmeCreating(false);
        this.domain.setIsFmeUpdating(false);
    }

    getCurrentGridRecords() {
        if (!this.domain.currentGridResults) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords() {
        if (!this.domain.originalFmeGridData) {
            this.domain.originalFmeGridData = [];
        }
        return this.domain.originalFmeGridData;
    }

    setCurrentGridRecords(recordList) {
        this.domain.currentGridResults = recordList;
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    // #Record Lock

    shouldCheckRecordLockInThisScreen() {
        return this.name != 'failuremodeeffects' && this.getCurrentRecordSn() > 0;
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
                        this.subscribeFmeRecord();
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
            "moduleCode":   "FME"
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
                        return this.updateRecordLockWithNewSession("FME", lockSn);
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
            this.handleRecordLockForSameUserOnNotificationArrived(data, "FME", {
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

    lockFme ( lockSn ) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                cleanUpPromise = this.unlockFme(this.getRecordLockedInCurrentSession(), true);
            }
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "FME",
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

    unlockFme ( lockSn, cleanup ) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "FME"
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

    getSubscriptionTokenForCurrentFmeRecord(fmesn) {
        if (!fmesn) {
            fmesn = this.getCurrentRecordSn();
        }
        return "FME" + fmesn + this.userData.businessUnit;
    }

    getCurrentRecordSn() {
        return lodash.get(this, "domain.selectedFmeListRow.fmesn", 0);
    }

    isScreenReadOnly() {
        return !this.doesUserHasEditMenuAccessOnScreen() || this.objectIsEmpty(this.domain.fmeData) || this.objectIsEmpty(this.domain.getFmeRecord()) || this.domain.isFmeRecordViewOnly();
    }

    unsubscribeFmeRecord() {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(fmesn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentFmeRecord(fmesn), this);
            });
        }
    }

    subscribeFmeRecord() {
        if (this.notificationService) {
            this.unsubscribeFmeRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentFmeRecord(), this);
            this.subscribedRecords.push(this.getCurrentRecordSn());
        }
    }

    // TODO:

    isGoingToIdentificationToCreate() {
        return this.getGoingToState().includes( "app.failuremodeeffects.fmeidentification") && this.domain.isFmeCreating;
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
                        if (this.name != "failuremodeeffects") {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( ( this.name == 'fmeTaskPlan' || !this.getGoingToState().includes( "app.failuremodeeffects" ) || this.getGoingToState().includes( "app.failuremodeeffects.fmelist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockFme( this.getRecordLockedInCurrentSession() );
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeFmeRecord();
                }
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockFme( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn() && this.notificationServic) {
                    this.unsubscribeFmeRecord();
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    processToNextStatus(approvalOrLoginId, userAcceptedAllWarnings) {
        if (userAcceptedAllWarnings) {
            this.actuallyProcessToNextStatus(approvalOrLoginId, userAcceptedAllWarnings);
        } else {
            this.scope.$broadcast(this.BROADCAST_MESSAGES.VALIDATE_REQUIRED_CUSTOM_FIELDS, {
                "approvalOrLoginId": approvalOrLoginId
            });
        }
    }

    actuallyProcessToNextStatus(approvalOrLoginId, userAcceptedAllWarnings) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.requireGroupForProcess = false;
            let fmesn = this.domain.getFmeRecord().fmesn;
            this.lockFme(fmesn);
            let params = {
                "fmesn":                   fmesn,
                "businessUnit":            this.userData.businessUnit,
                "conditions":              this.getListQueryConditions(),
                "approvalOrLoginId":       approvalOrLoginId,
                "userAcceptedAllWarnings": userAcceptedAllWarnings
            };
            this.failureModeEffectsService.processToNextStatus(params).then(data => {
                if (data.validationFailed) {
                    this.scope.$broadcast(this.BROADCAST_MESSAGES.HANDLE_PROCESS_VALIDATION_ERRORS, {
                        "approvalOrLoginId": approvalOrLoginId,
                        "message":           data.message
                    });
                } else if (data.approvalOrLoginIdRequired) {
                    this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getFmeRecord().fmeSupplier, this.domain.getFmeRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                    openPersonApprovalGroupModal( this, "SINGLE_LOGIN_OR_APPROVAL_GROUP", false, false, supplierRestObj);
                } else if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.saveDataCompleted(data.fmeData, data.fmeListRow, false);
                    this.scope.$broadcast( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED );
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockFme(fmesn);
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
                this.scope.$emit(this.BROADCAST_MESSAGES.PROCESS_TO_NEXT_STATUS, {
                    "approvalOrLoginId":       approvalOrLoginId,
                    "userAcceptedAllWarnings": accept
                });
            }
        });
    }

    isViewOnlyUIConfig() {
        let menuAccess = this.getMenuAccess('FMEfrmFmeType');
        if (menuAccess && menuAccess != 'N') {
            return menuAccess.accessType != 'E';
        } else {
            return true;
        }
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
            if (key == 'fmePo') {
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
            if (key == 'fmePo') {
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
            'fmeSummary':           'FME_SUMMARY',
            'fmePo':                'PO_NUMBER',
            'fmeSupplier':          'SUPPLIER',
            'siteCode':             'SITE_CODE',
            'fmePn':                'PART_NUMBER',
            'fmeProgramcode':       'PROGRAM_CODE',
            'fmeProject':           'PROJECT',
            'fmeContract':          'CONTRACT',
            'customerNumber':       'CUSTOMER',
            'owner':                'OWNER',
            'dueDate':              'DATE_DUE',
            'category':             'CATEGORY_CODE',
            'fmeDocumentCompleted': 'FMEA_DOCUMENT_COMPLETE'
        };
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
        this.documentReversalFmeStatus = this.targetFmeStatusForPage();
        if (this.documentReversalFmeStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getFmeType() && this.domain.getFmeType().rvrsCmntPrmpt === 'T';
            angular.element('#documentReversalMess').modal('show');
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
        angular.element('#documentReversalMess').modal('hide');
        this.reverseFmeRecord();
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
        let params = {
            "fmesn":           this.domain.selectedFmeListRow.fmesn,
            "businessUnit":    this.domain.selectedFmeListRow.businessUnit ? this.domain.selectedFmeListRow.businessUnit : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalFmeStatus,
            "comments":        this.documentReversalComment,
            "conditions":      this.getListQueryConditions()
        };
        this.failureModeEffectsService.reverseFmeRecord(params).then( data => {
            if ( data.message ) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.fmeData, data.fmeListRow, false);
                this.scope.$broadcast( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED );
            }
        } );
    }

    canReassign() {
        return (
            !this.isInFmeTaskPlan() && this.domain.fmePwadmin && this.domain.fmePwadmin.alwReassign == 'T' &&
            this.domain.selectedFmeListRow && this.domain.selectedFmeListRow.fmesn > 0
        );
    }

    getDefaultContacts( fmeRecord) {
        if ( fmeRecord && fmeRecord.fmeSupplier ) {
            let params = {
                "supplier":     fmeRecord.fmeSupplier,
                "siteCode":     this.isNullOrEmpty( fmeRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : fmeRecord.siteCode,
                "businessUnit": fmeRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    reassignFmePrompt() {
        let fmeRecord = this.domain.getFmeRecord();
        let fmeType = angular.copy(this.domain.fmeData.fmeType);
        if (!this.isNullOrEmpty(fmeRecord.fmesn)) {
            this.lockFme(fmeRecord.fmesn).then(() => {
                if (this.getRecordLockedInCurrentSession() == fmeRecord.fmesn) {
                    this.reassignmentSupplier = fmeRecord.fmeSupplier;
                    this.reassignmentSiteCode = fmeRecord.siteCode;
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, fmeRecord.fmeSupplier, fmeRecord.siteCode, true, true, true);
                    setTimeout(() => {
                        angular.element('#reassignModel').modal('show');
                        openReassignModal(fmeType, this, "FME", this.domain.fmePwadmin.allowReassignEmailCc == 'T', supplierRestObj);
                    }, 0);
                }
            });
        }
    }

    reassignFme(newWhoResp, reassignComntText, ccLoginId) {
        let fmeRecord = this.domain.getFmeRecord();
        if (!this.isNullOrEmpty(fmeRecord.fmeWhoResp) && fmeRecord.fmeWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessFme').modal('show');
            this.cancelReassignModal();
        } else if (!this.isNullOrEmpty(fmeRecord.fmesn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   fmeRecord.fmeSupplier,
                "siteCode":                   fmeRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };

            this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessFme').modal('show');
                    this.cancelReassignModal();
                } else if (!data.data.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    angular.element('#warningMessFme').modal('show');
                    this.cancelReassignModal();
                } else {
                    let params = {
                        "fmesn":               fmeRecord.fmesn,
                        "businessUnit":        fmeRecord.businessUnit,
                        "newFmeWhoResp":       newWhoResp,
                        "ccLoginId":           ccLoginId ? ccLoginId : "",
                        "reassignCommentText": reassignComntText ? reassignComntText : null,
                        "conditions":          this.getListQueryConditions()
                    };
                    this.failureModeEffectsService.reassignFmeRecord(params).then(data => {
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
                }
            });
        } else {
            this.cancelReassignModal();
        }
    }

    cancelReassignModal() {
        this.unlockFme(this.domain.fmeData.fmeRecord.fmesn);
    }
}

export default FailureModeEffectsController;
