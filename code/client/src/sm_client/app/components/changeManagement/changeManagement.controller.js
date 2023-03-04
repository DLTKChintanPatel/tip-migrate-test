// LINT_TAG 401E6EB5A1C94F26F9C98162C4B20F20B56D7B32B679D72DC849420A467918B4

import $log from 'hlog';
import ComponentController from '../components.controller';
import lodash from 'lodash';

import { openDataSegmentFindForm } from '../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openPersonApprovalGroupModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
// import { openCmSubscriptionPrompt } from './cmSubscription/cmSubscription.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import { openDmDocumentFindForm } from '../common/dmDocumentFindForm/dmDocumentFindForm.controller';
import { openMfgPlanFindForm } from '../common/mfgPlanFindForm/mfgPlanFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';
import { openLinkedCaCreationPrompt } from './../common/linkedCaCreationPrompt/linkedCaCreationPrompt.controller';
import { openCmSubscriptionPrompt } from './cmSubscription/cmSubscription.controller';

class ChangeManagementController extends ComponentController {
    constructor ( name, dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain) {
        super( name, dataService, $state, $q, $scope, changeManagementDomain);
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.domain = changeManagementDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.changeManagementService = changeManagementService;
        this.notificationService = notificationService;
        this.userData = this.dataService.getUser().getUserData();
        this.timeout = $timeout;
        this.cmTypeDomain = cmTypeDomain;
        this.BROADCAST_MESSAGES = {
            "CREATE_CM":             'CM_RECORD_CREATE',
            "SAVE_CM":               'CM_RECORD_SAVE',
            "CM_RECORD_CHANGED":     'CM_RECORD_CHANGED',
            "MAKE_SCREEN_VIEW_ONLY": "MAKE_SCREEN_VIEW_ONLY",
            "CM_TYPE_RECORD_EDITED": "CM_TYPE_RECORD_EDITED"
        };

        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.CMfrmCmProcess1130.accessType') == 'E';
        this.findFormLoaded = {};
        if (this.isHeaderScreen()) {
            this.getCmAuxiliaryData(this.isComingFromDifferentScreen());
        }
        this.subscribeForRecordLockNotification();
        // this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createCmApprovalGroup method called in this class
        // this.cmTypeToCmProcessReportList = null;
        // this.cmProcessReportTypeList = null;
        this.domain.allAttachmentBarSettings = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
    }

    isComingFromDifferentScreen() {
        return !this.$state.previousState.name.includes("app.changemanagement");
    }

    isHeaderScreen() {
        return this.name == this.domain.CHANAGE_MANAGEMENT_ENUMS.screenNames.Header;
    }

    doesUserHasEditMenuAccessOnScreen() {
        return this.domain.userHasEditAccess;
    }

    drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getCmRecord().cmWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        if (this.isFromUIConfig) {
            return;
        }
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getCmRecord().whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    isEditingRecord() {
        return (this.domain.isCmCreating || this.domain.isCmUpdating);
    }

    allowPrev() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.currentCmRecordIndex > 0 );
    }

    allowNext() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.currentCmRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    canCreateCmRecord() {
        return !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.userHasEditAccess && lodash.get(this, "domain.cmPwadmin.allowDocumentCreation", "F") == "T";
    }

    canDeleteCmRecord() {
        return !this.isEditingRecord() && !this.domain.processingGridDataEdited && !this.isScreenReadOnly();
    }

    canProcessCmRecord() {
        return !this.isEditingRecord() &&
            !this.isScreenReadOnly() &&
            (
                (this.domain.currentTab == "cmProcessing" && this.canProcessCmRecordOnProcessingTab())
                || (this.domain.currentTab == "cmApproval" && this.getCmRecordToRead().cmStatus == "WA")
                || (this.domain.currentTab == "cmClosure" && this.canProcessCmRecordOnClosureTab())
            );
    }

    canProcessCmRecordOnProcessingTab() {
        return (this.getCmRecordToRead().cmStatus == "NEW" && lodash.get(this, "domain.cmPwadmin.allowProcNew", "F") == "T")
            || (this.getCmRecordToRead().cmStatus == "WP" && lodash.get(this, "domain.cmPwadmin.allowProcWp", "F") == "T");
    }

    canProcessCmRecordOnClosureTab() {
        return (this.getCmRecordToRead().cmStatus == "WCL" && lodash.get(this, "domain.cmPwadmin.allowProcWcl", "F") == "T" ) && !this.isClsAssignedToUser(this.getCmRecordToRead(), this.domain.getCmType());
    }

    isClsAssignedToUser(cmRecord, cmType) {
        return (cmType && cmType.restrictCls && cmType.restrictCls == "T" &&
         cmRecord && cmRecord.cmWhoResp &&
         !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, cmRecord.cmWhoResp, this.enums.MODULE_NAME.CM));
    }

    saveOrCancelEnabled() {
        return this.isEditingRecord();
    }

    prevRecord () {
        this.navigateCmRecord ( -1 );
    }

    nextRecord () {
        this.navigateCmRecord ( 1 );
    }

    firstRecord () {
        this.navigateCmRecord ( 0 );
    }

    lastRecord () {
        this.navigateCmRecord( this.domain.currentGridResults.length );
    }

    createCmRecord() {
        this.cmTypeListGridContainer = this.enums.SELECT_CM_TYPE_LIST_GRID_CONTAINER;
        this.cmTypeListConfigGenericName = this.enums.SELECT_CM_TYPE_LIST_GRID_GENERIC_NAME;
        this.cmTypeListGridConfig = this.getCmTypeListGridConfig();
        this.changeManagementService.getCmTypesToCreate().then( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.cmTypeListGridData = data.cmTypeList;
                if (lodash.size(this.cmTypeListGridData) > 0) {
                    this.generateCmStyleLabelFromValueForCmCreate(this.cmTypeListGridData);
                }
                this.showCmTypeModal();
            }
        });
    }

    generateCmStyleLabelFromValueForCmCreate(cmTypeList) {
        cmTypeList.forEach(cmType => {
            //Get the presentable label for cmStyle from domain mapping
            cmType.cmStyleLabel = this.getVariMessage(this.domain.CHANAGE_MANAGEMENT_ENUMS.cmStyles[cmType.cmStyle]);
        });
    }

    getCmTypeListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.changeManagementService.getCmTypeListGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.cmTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.cmTypeListGridData && this.cmTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( 0 );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.cmTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.cmTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.jQueryEvent.key );
            if (e.jQueryEvent.key == 'Enter') {
                e.handled = true;
                this.cmTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.cmTypeListGridContainer, this.cmTypeListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.cmTypeListGridContainer, this.cmTypeListConfigGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    getEmptyCmData() {
        return {
            "cmRecord":       {},
            "cmType":         {},
            "additionalInfo": {
                "partDescription": null
            },
            "isCmViewOnly": true
        };
    }

    cmTypeSelectOKClick () {
        this.findRefDocumentsOnCmCreationAndInitialize();
    }

    findRefDocumentsOnCmCreationAndInitialize() {
        if (!this.isNullOrEmpty(this.cmTypeSelect) && this.cmTypeSelect.cmStyle) {
            switch (this.cmTypeSelect.cmStyle) {
                case "documentManagementChangeRequest":
                    this.findFormLoaded.dmTemplateFindForm = true;
                    setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        openDmDocumentFindForm(this, null, {
                            "useCase": this.enums.FIND_FORM_USE_CASES.CM_TYPE_SELECT
                        });
                    }, 0);
                    break;
                case "manufacturingPlanChangeRequest":
                    this.findFormLoaded.mfgPlanFindForm = true;
                    setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        openMfgPlanFindForm(this, {
                            "useCase": this.enums.FIND_FORM_USE_CASES.CM_TYPE_SELECT
                        });
                    }, 0);
                    break;
                default:
                    this.initializeCmCreation();
                    break;
            }
        }
    }

    dmDocumentFindClickCancel() {
        this.findFormLoaded.dmTemplateFindForm = false;
        this.cancelChanges();
    }

    selectDmDocumentFind(row) {
        this.findFormLoaded.dmTemplateFindForm = false;
        if (row) {
            let refDocObj = {
                "refDocModuleCode": "DM",
                "refDocSequence":   row.dmsn,
                "refDocRevision":   row.docRev
            };
            this.initializeCmCreation(refDocObj);
        }
    }

    mfgPlanFindFormGrindClickCancel() {
        this.findFormLoaded.mfgPlanFindForm = false;
        this.cancelChanges();
    }

    mfgPlanFindFormGridClickOK(row) {
        this.findFormLoaded.mfgPlanFindForm = false;
        if (row) {
            let refDocObj = {
                "planNumber":   row.planNumber,
                "planRevision": row.planRevision
            };
            this.initializeCmCreation(refDocObj);
        }
    }

    initializeCmCreation(refDocObj = {}) {
        let cmType = this.cmTypeSelect;
        let cmData = this.getEmptyCmData();
        cmData.cmRecord = this.getNewCmRecord(cmType);
        cmData.cmRecord = {
            ...cmData.cmRecord,
            ...refDocObj
        };
        cmData.cmType = cmType;
        cmData.isCmViewOnly = false;
        this.setOriginalCurrentCmRecord(this.domain.selectedCmListRow);
        this.domain.selectedCmListRow = {};
        this.setDomainFlagsForCmCreation();
        this.setCmDataInScreen(cmData);
        this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_CM);
    }

    getNewCmRecord(cmType) {
        let newCmRecord = {
            "revision":     1,
            "cmStatus":     'NEW',
            "whoModified":  '',
            "cmWhoResp":    this.userData.loginId,
            "cmSupplier":   this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "cmnumber":     cmType ? cmType.type + '-NEW' : 'CM-NEW',
            "cmRev":        'A',
            "cmType":       cmType ? cmType.type : null,
            "typeRev":      cmType ? cmType.typeRev : null
        };
        return newCmRecord;
    }

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage = null) {
        if (this.objectIsEmpty(stateParams) && this.$state.current.name.includes('app.changemanagement.cmidentification')) {
            if (alternateBroadcastMessage) {
                this.scope.$broadcast( alternateBroadcastMessage );
            }
        } else {
            this.$state.go( 'app.changemanagement.cmidentification', stateParams );
        }
    }

    navigateToProcessing() {
        this.$state.go('app.changemanagement.cmprocessing');
    }

    navigateToApproval() {
        this.$state.go('app.changemanagement.cmapprovals');
    }

    navigateToClosure() {
        this.$state.go('app.changemanagement.cmclosure');
    }

    showCmTypeModal() {
        angular.element( '#cmTypeSelectId' ).modal( 'show' );
    }

    setDomainFlagsForCmCreation() {
        this.domain.setIsCmCreating(true);
        this.domain.setIsCmUpdating(false);
    }

    setOriginalCurrentCmRecord() {
        let currentSelectedRow = angular.copy(this.domain.selectedCmListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    deleteCmRecord() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord () {
        let params = {
            "cmsn":         this.domain.selectedCmListRow.cmsn,
            "businessUnit": this.domain.selectedCmListRow.businessUnit ? this.domain.selectedCmListRow.businessUnit : this.userData.businessUnit,
        };
        this.dataService.deleteCm(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // deal with real result list here
                let index = this.domain.originalCmGridData.indexOf(this.domain.selectedCmListRow);
                if (index >= 0) {
                    this.domain.originalCmGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentGridResults.indexOf(this.domain.selectedCmListRow);
                if (visibleIndex >= 0) {
                    this.domain.currentGridResults.splice(visibleIndex, 1);
                }
                if (this.domain.currentGridResults.length) {
                    this.domain.currentCmRecordIndex--;
                    this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentCmRecordIndex]);
                } else {
                    this.domain.currentCmRecordIndex = 0;
                    this.$state.go("app.changemanagement.cmlist");
                }
            }
        });
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast( this.BROADCAST_MESSAGES.SAVE_CM );
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.setIsCmCreating(false);
            this.domain.setIsCmUpdating(false);
            if (!this.objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setCmDataInScreen(this.getEmptyCmData());
                this.$state.go('app.changemanagement.cmlist');
            }
        });
    }

    navigateCmRecord(indexMove) {
        if (this.domain.currentGridResults) {
            if (indexMove == 0) {
                this.selectCmGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults.length - 1) {
                this.selectCmGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectCmGridRow(this.domain.currentCmRecordIndex + indexMove);
            }
        }
    }

    selectCmGridRow ( index ) {
        if ( index > -1 ) {
            if ( this.domain.getCmRecord() && this.domain.getCmRecord().cmsn > 0 ) {
                this.unlockCm( this.domain.getCmRecord().cmsn );
            }

            this.domain.currentCmRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCmRecordIndex] );
        }
    }

    cleanUpForPreviousRecord() {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockCm(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeCmRecord();
    }

    setCurrentRecord(record) {
        this.cleanUpForPreviousRecord();
        this.domain.selectedCmListRow = record;
        this.setOriginalCurrentCmRecord(this.domain.selectedCmListRow);
        this.domain.currentCmRecordIndex = this.domain.currentGridResults.findIndex(row => row.cmsn == record.cmsn && row.businessUnit == record.businessUnit);
        this.domain.setCmData({});

        return this.getCmData(record).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.cmRecord) {
                this.setCmDataInScreen(data);
                this.scope.$broadcast(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED);
            }
        });
    }

    getCmData(record) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "cmsn":         record.cmsn,
        };
        return this.changeManagementService.getCmData(params);
    }

    showWarningMessage(msgKey) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    getCmAuxiliaryData (force) {
        if (force || this.objectIsEmpty(this.domain.cmPwadmin)) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.changeManagementService.getCmAuxiliaryData(params)
                .then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.cmPwadmin) {
                            this.domain.cmPwadmin = data.cmPwadmin;
                        }
                        this.domain.categoryList = data.categoryList ? data.categoryList : [];
                        this.domain.changeDispositionList = data.changeDispositionList ? data.changeDispositionList : [];
                        this.domain.changeClassificationList = data.changeClassificationList ? data.changeClassificationList : [];
                        this.domain.changePriorityList = data.changePriorityList ? data.changePriorityList : [];
                    }
                });
        }
    }

    subscriptionEnabled () {
        return this.domain.getCmRecord() && this.domain.getCmRecord().cmsn && this.domain.cmPwadmin && (this.domain.cmPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.cmPwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPromp() {
        this.findFormLoaded.subscriptionPrompt = true;
        let params = {
            "cmsn":                   this.domain.getCmRecord().cmsn,
            "allowSubscribeOwnLogin": this.domain.cmPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": this.domain.cmPwadmin.allowSubscribeAllLogin,
            "supplier":               this.domain.getCmRecord().cmSupplier,
            "siteCode":               this.domain.getCmRecord().siteCode,
            "supplierRestricted":     this.domain.supplierRestrictionObj.supplierRestricted
        };
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openCmSubscriptionPrompt(params);
        }, 0);
    }

    getCmRecordToRead() {
        return lodash.cloneDeep(this.domain.getCmRecord());
    }

    doFocus() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    // If new date fields are added, please update in CaIdentification controller as well
    getAllDateFieldsOfCmRecord() {
        return [ 'cmDateCreat', 'dateModified', 'dueDate', 'cmExtension',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (cmRecord) {
        if (cmRecord) {
            let allDateFields = this.getAllDateFieldsOfCmRecord();
            allDateFields.forEach(dateField => {
                cmRecord[dateField] = cmRecord[dateField] ? this.dateToFrmtDateDetailedWithoutAmPm(cmRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (cmRecord) {
        if (cmRecord) {
            let allDateFields = this.getAllDateFieldsOfCmRecord();
            allDateFields.forEach(dateField => {
                cmRecord[dateField] = cmRecord[dateField] ? this.frmtDateToDate(cmRecord[dateField]) : null;
            });
        }
    }

    resetCmRecordTextAttachmentEditFlags(cmRecord) {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isChangeDescTextRevised", "isReasonChangeTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isChangeDescAttachRevised", "isReasonChangeAttachRevised" ];
        textAttachmentEditFlags.forEach(flagName => cmRecord[flagName] = 'F');
    }

    dataModified(lockRecord = true) {
        this.domain.setIsCmUpdating(true);
        if (lockRecord && !this.domain.isCmCreating) {
            this.lockCm(this.domain.getCmRecord().cmsn);
        }
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from CM Type setup*/
    addDataSegment(fromEngr) {
        let findFormParams = {
            "appliesTo": this.domain.CHANAGE_MANAGEMENT_ENUMS.CustomDataSegmentModule,
            "fromEngr":  fromEngr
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
                    this.updateCmType(this);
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
                this.updateCmType(this);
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
            "moduleType":          this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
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
        let moduleFk = this.domain.getCmType() ? this.domain.getCmType().cmTypePk : 0;
        let moduleRev = this.domain.getCmType() ? this.domain.getCmType().typeRev : 0;
        let moduleSn = 0;
        let params = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.changeManagementService.getAllCustomElements(params).then(data => {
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
            return Promise.resolve();
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(cmRecord) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if (cmRecord && cmRecord.cmsn && elementIdList.length > 0) {
            let params = {
                "elementIdList": elementIdList,
                "moduleName":    this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
                "moduleSn":      cmRecord.cmsn,
                "screenName":    this.name,
                "businessUnit":  cmRecord.businessUnit
            };
            return this.changeManagementService.getSavedCustomElementData( params ).then( data => {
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
            "moduleType":   this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.changeManagementService.getMemoText( params ).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (cmRecord) {
        let dataToSave = this.createCustomElementDataDto();
        return this.$q((resolve, reject) => {
            if (cmRecord && cmRecord.cmsn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "moduleSn":           cmRecord.cmsn,
                    "screenName":         this.name
                };
                this.changeManagementService.saveCustomElementDataForCm(params).then(data => {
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
    createCustomElementDataDto () {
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
        let moduleFk = this.domain.getCmType() ? this.domain.getCmType().cmTypePk : 0;
        let moduleRev = this.domain.getCmType() ? this.domain.getCmType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.changeManagementService.updateRecordsToElementsRelation(params).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    insertRecordIntoGrid(listRow) {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentCmRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(cmListRow) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (this.objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, cmListRow);
        let matchFunction = (cmRec1, cmRec2) =>  cmRec1.cmsn == cmRec2.cmsn && cmRec1.businessUnit == cmRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), cmListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), cmListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    setCmDataInScreen(cmData) {
        if (cmData) {
            this.domain.setCmData(cmData);
            this.domain.setCmRecord({ ...this.domain.getCmRecord(), ...this.domain.getCmRecordAdditionalInfo() });
            this.formatStringToDate(this.domain.getCmRecord());
            this.resetCmRecordTextAttachmentEditFlags(this.domain.getCmRecord());
            this.domain.setHeaderInfo(this.domain.getCmRecord());
            if (cmData.isCmViewOnly) {
                this.makeScreenViewOnly();
            }
        } else {
            this.setCmDataInScreen(this.getEmptyCmData());
        }
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsCmRecordViewOnly(true);
        this.scope.$broadcast(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY);
    }

    saveDataCompleted(cmData, cmListRow, insertNewRecord, unlock = true) {
        this.resetEditFlags();
        if (!this.objectIsEmpty(cmData)) {
            this.setCmDataInScreen(cmData);
        }
        if (!this.objectIsEmpty(cmListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(cmListRow);
            }
            this.updateSelectedListRow(cmListRow);
        }
        if (unlock) {
            this.unlockCm(this.domain.getCmRecord().cmsn, true);
        }
    }

    resetEditFlags() {
        this.domain.setIsCmCreating(false);
        this.domain.setIsCmUpdating(false);
    }

    getCurrentGridRecords() {
        if (!this.domain.currentGridResults) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords() {
        if (!this.domain.originalCmGridData) {
            this.domain.originalCmGridData = [];
        }
        return this.domain.originalCmGridData;
    }

    setCurrentGridRecords(recordList) {
        this.domain.currentGridResults = recordList;
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    // // #Record Lock

    shouldCheckRecordLockInThisScreen() {
        return this.name != 'changemanagement' && this.getCurrentRecordSn() > 0;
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
                        this.subscribeCmRecord();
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
            "moduleCode":   "CM"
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
                        return this.updateRecordLockWithNewSession("CM", lockSn);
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
            this.handleRecordLockForSameUserOnNotificationArrived(data, "CM", {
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

    lockCm ( lockSn ) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                cleanUpPromise = this.unlockCm(this.getRecordLockedInCurrentSession(), true);
            }
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "CM",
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

    unlockCm ( lockSn, cleanup ) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "CM"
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

    getSubscriptionTokenForCurrentCmRecord(cmsn) {
        if (!cmsn) {
            cmsn = this.getCurrentRecordSn();
        }
        return "CM" + cmsn + this.userData.businessUnit;
    }

    getCurrentRecordSn() {
        return lodash.get(this, "domain.selectedCmListRow.cmsn", 0);
    }

    isScreenReadOnly() {
        return !this.doesUserHasEditMenuAccessOnScreen() || this.objectIsEmpty(this.domain.cmData) || this.domain.isCmRecordViewOnly();
    }

    unsubscribeCmRecord() {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(cmsn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentCmRecord(cmsn), this);
            });
        }
    }

    subscribeCmRecord() {
        if (this.notificationService) {
            this.unsubscribeCmRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentCmRecord(), this);
            this.domain.subscribedRecords.push(this.getCurrentRecordSn());
        }
    }

    isGoingToIdentificationToCreate() {
        return this.getGoingToState().includes( "app.changemanagement.cmidentification") && this.domain.isCmCreating;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    let processRecordEdited = !this.isFromUIConfig && (this.isEditingRecord() || this.domain.processingGridDataEdited)
                        && !this.isGoingToIdentificationToCreate();
                    if (processRecordEdited) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        if (this.name != this.domain.CHANAGE_MANAGEMENT_ENUMS.screenNames.Header) {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( ( this.name == 'cmTaskPlan' || !this.getGoingToState().includes( "app.changemanagement" ) || this.getGoingToState().includes( "app.changemanagement.cmlist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockCm( this.getRecordLockedInCurrentSession() );
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeCmRecord();
                }
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockCm( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn() && this.notificationService) {
                    this.unsubscribeCmRecord();
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getReassignInfoForProcess() {
        let cmRecord = this.domain.getCmRecord();
        let cmType = angular.copy(this.domain.cmData.cmType);
        let reassignInfo = {
            "reassignCmRecord": true
        };
        switch (cmRecord.cmStatus) {
            case "NEW":
                //Target status WP
                if (!this.isNullOrEmpty(cmType.loginApprWpAssignee)) {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord":    true,
                        "reassignTo":          cmType.loginApprWpAssignee,
                        "reassignToCcLoginId": cmType.loginApprWpCcEmail
                    };
                } else {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord": false
                    };
                }
                break;
            case "WA":
                if (!this.isNullOrEmpty(cmType.loginApprWclAssignee)) {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord":    true,
                        "reassignTo":          cmType.loginApprWclAssignee,
                        "reassignToCcLoginId": cmType.loginApprWclCcEmail
                    };
                } else {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord": false
                    };
                }
                break;
            default:
                break;
        }
        return reassignInfo;
    }

    processToNextStatus(approvalOrLoginId) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.requireGroupForProcess = false;
            let cmsn = this.domain.getCmRecord().cmsn;
            this.lockCm(cmsn);
            let reassignInfoForProcess = this.getReassignInfoForProcess();
            let params = {
                "cmsn":              cmsn,
                "businessUnit":      this.userData.businessUnit,
                "conditions":        this.getListQueryConditions(),
                "approvalOrLoginId": approvalOrLoginId,
                ...reassignInfoForProcess
            };
            this.changeManagementService.processToNextStatus(params).then(data => {
                if (data.validationFailed) {
                    this.handleProcessValidationErrors(data.message);
                } else if (data.approvalOrLoginIdRequired) {
                    this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getCmRecord().cmSupplier, this.domain.getCmRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                    openPersonApprovalGroupModal( this, "SINGLE_LOGIN_OR_APPROVAL_GROUP", false, false, supplierRestObj);
                } else if (data.message) {
                    let message = data.message;
                    if (data.message == "THE_CM_TYPE_REQUIRES_THAT_ALL_LINKED_CA_BE_CLOSED_PRIOR_TO_CLOSING_CM_RECORD") {
                        message = this.getVariMessage(message).replace("%1%", this.domain.getCmRecord().caNum);
                    }
                    this.showWarningMessage(message);
                } else {
                    this.saveDataCompleted(data.cmData, data.cmListRow, false);
                    this.scope.$broadcast( this.BROADCAST_MESSAGES.CM_RECORD_CHANGED );
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockCm(cmsn);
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
        if (this.getCmRecordToRead().cmStatus == "WA") {
            this.navigateToApproval();
        } else if (this.getCmRecordToRead().cmStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    handleProcessValidationErrors(message) {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, true);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];

        this.isUserAcceptedWarning(errorMessage, null); // only show prevent messages
    }

    isViewOnlyUIConfig() {
        return lodash.get(this, 'userData.menuAccessMap.CMfrmCmType1135.accessType', null) != 'E';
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
            if (key == 'cmPo') {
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
            if (key == 'cmPo') {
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
            'cmSummary':              'CM_SUMMARY',
            'cmPo':                   'PO_NUMBER',
            'cmSupplier':             'SUPPLIER',
            'siteCode':               'SITE_CODE',
            'cmPn':                   'PART_NUMBER',
            'cmProgramcode':          'PROGRAM_CODE',
            'cmProject':              'PROJECT',
            'cmContract':             'CONTRACT',
            'customerNumber':         'CUSTOMER',
            'owner':                  'OWNER',
            'dueDate':                'DATE_DUE',
            'category':               'CATEGORY_CODE',
            'changeClassification':   'CHANGE_CLASSIFICATION',
            'changeDisposition':      'CHANGE_DISPOSITION',
            'changePriority':         'CHANGE_PRIORITY',
            "changeDescComment":      'CHANGE_DESC',
            "reasonForChangeComment": 'REASON_FOR_CHANGE',
            "dmNum":                  'DM_NUMBER'
        };
    }

    isTrueValue(value) {
        if (value == 'T') {
            return true;
        }
        if (value == 'F') {
            return false;
        }
        return value;
    }

    createCa() {
        let propertyMap = {
            "modLinkSn":     "cmsn",
            "caSummary":     "cmSummary",
            "caSupplier":    "cmSupplier",
            "siteCode":      "siteCode",
            "caPn":          "cmPn",
            "caPnRev":       "cmPnRev",
            "caSupPn":       "cmSupPn",
            "mfgPartNumber": "mfgPartNumber",
            "caContract":    "cmContract",
            "caProject":     "cmProject",
            "caProgramCode": "cmProgramcode",
        };

        let lines = this.prepareCaLines();

        let copiedRecord = this.getCmRecordToRead();
        let params = {
            "parentRecord":        copiedRecord,     //Object from where you want to copy data to CA identification
            "parentLines":         lines,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":         propertyMap,      //Map which map properties of two module
            "currentModule":       'CM',           //Module in which you are currently in
            "letterFieldName":     'cmsn',    //Filed name of letter eg: ncLetter, chLetter
            "allowLetterSelect":   false,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":         lines[0],     //allowLetterSelect is false than set the current line as default line
            "moduleFk":            this.domain.getCmType().cmTypePk,
            "moduleRev":           this.domain.getCmType().typeRev,
            "moduleName":          "CM",
            "moduleSn":            copiedRecord.cmsn,
            "screenName":          "cmProcessing",
            "skipLetterSelection": true,
        };

        this.lockCm(this.domain.getCmRecord().cmsn).then(data => {
            if (this.domain.lockedSnInCurrentSession == this.domain.getCmRecord().cmsn
                && !this.domain.currentRecordLockedByOther) {
                this.findFormLoaded.linkedCaCreation = true;
                this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    openLinkedCaCreationPrompt(this, params);
                }, 0);
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.showMessageBox("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    canCreateCa () {
        return !(this.isScreenReadOnly() ||
                lodash.get(this.domain.getCmType(), "cmStyle", "" ) == "engineeringChangeRequest" ||
                lodash.get(this.domain.getCmRecord(), "caNum", null) != null ||
                lodash.get(this.domain.getCmType(), "usingCaTrace", "F" ) != "T" ||
                lodash.get(this.domain, "cmPwadmin.allowCaDocumentCreation", "F") != "T" ||
                lodash.get(this.domain.getCmRecord(), "cmStatus", "") != "WP");
    }

    prepareCaLines() {
        let shouldTransferText = lodash.get(this.domain.getCmType(), "transferTextGenCA", "F" ) == "T";
        let discrepSourceMtsn = shouldTransferText ? lodash.get(this.domain.getCmRecord(), "changeDescMtsn", 0) : 0;
        let attachmentGrp = shouldTransferText ? lodash.get(this.domain.getCmRecord(), "changeDescAttachGrp", 0) : 0;

        let lineItem = {
            "discrepSourceMtsn":   discrepSourceMtsn,
            "discrepSourceBU":     this.userData.businessUnit,
            "discrepSourceModule": "CM",
            "attachmentGrp":       attachmentGrp,
            "cmsn":                lodash.get(this.domain.getCmRecord(), "cmsn", 0),
            "businessUnit":        this.domain.getCmRecord().businessUnit
        };
        return [ lineItem ];
    }

    getUserCanViewPage ( thisScope, screen ) {
        return ( !thisScope.objectIsEmpty( screen ) && screen.accessType != 'N' );
    }

    allowReverse() {
        let row = this.domain.getCmRecord();
        if (!row) {
            return false;
        }
        if (this.domain.currentRecordLockedByOther) {
            return false;
        }
        if (row.cmStatus === 'NEW' || row.cmStatus === 'VD') {
            return false;
        }

        let cmType = this.domain.getCmType();
        if ((this.domain.cmPwadmin.alwReverseRevisionClose !== 'T' || lodash.get(cmType, "alwRvrsFromCls", 'F') !== 'T') && row.cmStatus === 'CLS') {
            return false;
        }

        let tabList = [ 'list', 'actionhistory', 'closure', 'approvals', 'processing' ];
        if (this.domain.cmPwadmin.alwReverseRevisionOther === 'T' && row.cmStatus === 'WCL' && !this.checkCurrentPage(tabList.splice(0, 3))) {
            return true;
        }
        if (this.domain.cmPwadmin.alwReverseRevisionOther === 'T' && row.cmStatus === 'WA' && !this.checkCurrentPage(tabList.splice(0, 4))) {
            return true;
        }
        if (this.domain.cmPwadmin.alwReverseRevisionOther === 'T' && row.cmStatus === 'WP'  && !this.checkCurrentPage(tabList)) {
            return true;
        }
        if ( this.domain.cmPwadmin.alwReverseRevisionClose === 'T' && row.cmStatus === 'CLS' &&
                !this.checkCurrentPage(tabList.splice(0, 2)) && lodash.get(cmType, "alwRvrsFromCls", 'F') === 'T' ) {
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

    reverseClicked() {
        if (this.isEditingRecord()) {
            this.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalCmStatus = this.targetCmStatusForPage();
        if (this.documentReversalCmStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getCmType() && this.domain.getCmType().rvrsCmntPrmpt === 'T';
            angular.element('#documentReversalMess').modal('show');
        }
    }

    documentReversalClickRestore() {
        this.documentReversalComment = "";
    }

    documentReversalClickOk() {
        if (this.domain.getCmType() && this.domain.getCmType().rvrsCmntPrmpt === 'T'
            && this.domain.getCmType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.reverseCommentEditorInstance.focus();
                }, 0);
            });
            return;
        }
        angular.element('#documentReversalMess').modal('hide');
        this.reverseCmRecord();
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

    targetCmStatusForPage() {
        if (this.checkCurrentPage([ 'identification' ])) {
            return 'NEW';
        } else if (this.checkCurrentPage([ 'processing' ])) {
            return 'WP';
        } else if (this.checkCurrentPage([ 'approvals' ])) {
            return 'WA';
        } else if (this.checkCurrentPage([ 'closure' ])) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseCmRecord() {
        let params = {
            "cmsn":         this.domain.selectedCmListRow.cmsn,
            "businessUnit": this.domain.selectedCmListRow.businessUnit
                ? this.domain.selectedCmListRow.businessUnit
                : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalCmStatus,
            "comments":        this.documentReversalComment,
            "conditions":      this.getListQueryConditions()
        };
        this.changeManagementService.reverseCmRecord(params).then( data => {
            if ( data.message ) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.cmData, data.cmListRow, false);
                this.scope.$broadcast( this.BROADCAST_MESSAGES.CM_RECORD_CHANGED );
            }
        } );
    }

    canReassign() {
        return (
            this.domain.cmPwadmin && this.domain.cmPwadmin.alwReassign == 'T' &&
            this.domain.selectedCmListRow && this.domain.selectedCmListRow.cmsn > 0 &&
            !this.isEditingRecord() && this.isReassignAuthorOnly()
        );
    }

    isReassignAuthorOnly() {
        return (
            this.domain.getCmType() &&
            this.domain.getCmType().limitReassignToAuthor &&
            (
                this.domain.getCmType().limitReassignToAuthor != "T" ||
                this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.domain.getCmRecord().cmInspector, this.enums.MODULE_NAME.CM)
            )
        );
    }

    getDefaultContacts( cmRecord) {
        if ( cmRecord && cmRecord.cmSupplier ) {
            let params = {
                "supplier":     cmRecord.cmSupplier,
                "siteCode":     this.isNullOrEmpty( cmRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : cmRecord.siteCode,
                "businessUnit": cmRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessCm').modal('show');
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

    reassignCmPrompt() {
        let cmRecord = this.domain.getCmRecord();
        let cmType = angular.copy(this.domain.cmData.cmType);
        if (!this.isNullOrEmpty(cmRecord.cmsn)) {
            this.lockCm(cmRecord.cmsn).then(() => {
                if (this.getRecordLockedInCurrentSession() == cmRecord.cmsn) {
                    this.reassignmentSupplier = cmRecord.cmSupplier;
                    this.reassignmentSiteCode = cmRecord.siteCode;  
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, cmRecord.cmSupplier, cmRecord.siteCode, true, true, true);
                    this.timeout(() => {
                        angular.element('#reassignModel').modal('show');
                        openReassignModal(cmType, this, "CM", false, supplierRestObj);
                    }, 0);
                }
            });
        }
    }

    reassignCm(newWhoResp, reassignComntText, ccLoginId) {
        let cmRecord = this.domain.getCmRecord();
        if (!this.isNullOrEmpty(cmRecord.cmWhoResp) && cmRecord.cmWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessCm').modal('show');
            this.cancelReassignModal();
        } else if (!this.isNullOrEmpty(cmRecord.cmsn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   cmRecord.cmSupplier,
                "siteCode":                   cmRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };

            this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessCm').modal('show');
                    this.cancelReassignModal();
                } else if (!data.data.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    angular.element('#warningMessCm').modal('show');
                    this.cancelReassignModal();
                } else {
                    let params = {
                        "cmsn":                cmRecord.cmsn,
                        "businessUnit":        cmRecord.businessUnit,
                        "newCmWhoResp":        newWhoResp,
                        "ccLoginId":           ccLoginId ? ccLoginId : "",
                        "reassignCommentText": reassignComntText ? reassignComntText : null,
                        "conditions":          this.getListQueryConditions()
                    };
                    this.changeManagementService.reassignCmRecord(params).then(data => {
                        if (data.message) {
                            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data.cmData) {
                            let message = this.vari[0].CM_REASSIGNED_TO + " " + data.cmData.cmRecord.cmWhoResp;
                            this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.setCmData(data.cmData);
                            this.domain.setSelectedListRow(data.cmData.cmRecord);
                            this.domain.currentGridResults[this.domain.currentCmRecordIndex] = data.cmData.cmRecord;
                            this.domain.setHeaderInfo(data.cmData.cmRecord);
                            this.scope.$broadcast(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED);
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
        this.unlockCm(this.domain.getCmRecord().cmsn);
    }

    // updateTaskPlanData () {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit,
    //         "cmsn":        this.domain.headerInfo.cmsn
    //     };
    //     let self = this;
    //     this.changeManagementService.getCmTaskPlanList( params )
    //         .then( data => {
    //             $log.info( 'Received: ', data );
    //             if (data.message) {
    //                 self.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 self.domain.headerInfo.taskPlanData = data.cmTaskPlanList ? data.cmTaskPlanList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1 ) : [];
    //                 self.domain.headerInfo.hasTaskPlan = self.domain.headerInfo.taskPlanData.length > 0;
    //             }
    //         } );
    // }

    // openPresentationModal() {
    //     openCmStatusPresentationModal(this.domain.headerInfo.taskPlanData, this.domain.headerInfo);
    // }

    allowPrintReport() {
        return this.domain.allSelectedCmListRows && this.domain.allSelectedCmListRows.length > 0;
    }

    openReportModal() {
        this.processReport = {
            'reportOption':            'selectedCurCm',
            'printRelatedAttachments': false,
            'headerImage':             true
        };
        this.cmReportOptionChanged();
        angular.element('#processReport').modal('show');
    }

    cmReportOptionChanged() {
        this.reportTypeList = [];
        if (this.processReport.reportOption == "listOfAllCm") {
            this.reportTypeDisable = true;
            this.processReport.printRelatedAttachments = false;
            this.printRelAttachDisable = true;
            this.processReport.reportType = null;
        } else {
            this.reportTypeDisable = false;
            this.printRelAttachDisable = false;
            this.setCmTypeToCmProcessReportType();
        }
    }

    setCmTypeToCmProcessReportType() {
        this.getCmReportTypeByBU().then(()=> {
            if (this.objectIsEmpty(this.cmTypeToCmProcessReportList)) {
                let params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.changeManagementService.getCmTypeToRptTypeRelList(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.cmTypeToCmProcessReportList = data.cmTypeToCmProcessReportList;
                        this.filterReportSetup();
                    }
                });
            } else {
                this.filterReportSetup();
            }
        });
    }

    filterReportSetup() {
        this.reportTypeList = this.cmProcessReportTypeList.map(item => item.cmRptType);
        if (this.processReport.reportOption == "selectedCurCm") {
            let reportTypeRelList = this.getReportTypeRelListForCurrentlySelectedCm();
            if (reportTypeRelList != null && reportTypeRelList.length > 0) {
                this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
            }
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0
            && (!this.processReport.reportType
                 || (this.processReport.reportType
                    && this.reportTypeList.indexOf(this.processReport.reportType) < 0)
            )) {
            this.processReport.reportType = this.reportTypeList[0];
        }
        this.cmProcessReportTypeChanged();
    }

    cmProcessReportTypeChanged() {
        let processReportSetup = this.cmProcessReportTypeList.find(item => item.cmRptType == this.processReport.reportType);
        this.cmProcessReport = processReportSetup ? processReportSetup : {};
    }

    downloadReport () {
        angular.element('#processReport').modal('hide');
        downloadFileFromServer('PUT', 'cm/cmProcessReport', this.prepParamsForReport());
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (this.processReport.reportOption == "selectedCurCm") {
            params.cmsnList = [];
            if (this.domain.selectedCmListRow && this.domain.selectedCmListRow.cmsn) {
                params.cmsnList.push(this.domain.selectedCmListRow.cmsn);
            }
        } else if (this.processReport.reportOption == "selectedCm") {
            let selectedRows = this.domain.allSelectedCmListRows;
            params.cmsnList = selectedRows.map(item => item.cmsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.cmsn = this.cmsn;
        } else {
            params.cmsnList = this.domain.originalCmGridData.map(item => item.cmsn);
        }
        params.cmsn = this.cmsn;
        return params;
    }

    getCmReportTypeByBU() {
        let deferred = this.$q.defer();
        if (this.objectIsEmpty(this.cmProcessReportTypeList)) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.changeManagementService.getCmProcessReportTypeList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    deferred.reject();
                } else {
                    let tempCmProcessTypeList = [];
                    if (data.cmProcessReportList) {
                        tempCmProcessTypeList = data.cmProcessReportList.sort((a, b) => a.cmRptTypeOrder - b.cmRptTypeOrder);
                    }
                    this.cmProcessReportTypeList = tempCmProcessTypeList;
                    this.cmProcessReportTypeList.sort((a, b) => (a.cmRptType > b.cmRptType) ? 1 : -1);
                    deferred.resolve();
                }
            });
        } else {
            deferred.resolve();
        }

        return deferred.promise;
    }

    getReportTypeRelListForCurrentlySelectedCm() {
        let selectedCmType = [];
        selectedCmType.push(this.domain.cmData.cmType.type);
        let reportTypeRelListForCurCm = this.cmTypeToCmProcessReportList
            .filter(item => selectedCmType.includes(item.cmType))
            .map(item => item.cmRptType);
        return reportTypeRelListForCurCm;
    }
}

export default ChangeManagementController;
