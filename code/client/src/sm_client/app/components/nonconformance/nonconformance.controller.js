// LINT_TAG 884F9A7EDBBBAAA261CEF6CC75F500687715356A5193E62C2942A9F8BE1AC5A0
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring, gridGetSelectedRowsDataAll } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLoginIdFindForm } from '../common/loginIdFindForm/loginIdFindForm.controller';
import { runClockOn } from '../common/sfeClock/sfeClock.controller';
import { hideFirstPane, showFirstPane } from '../splitter/splitter'
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import * as dx from 'DevExpress';

class NonconformanceController extends ComponentController {
    constructor(name, dataService, nonconformancedomain, nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = nonconformancedomain;
        this.nonconformanceservice = nonconformanceservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.$compile = $compile;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        if (this.$state.previousState.url == "/sfetcmanageindenturenc" || this.$state.previousState.url == "/sfetcmanageindentureconfig") {
            this.savePreviousState();
        }

        this.getPwadmin();
        this.messageDialogBoxService = messageDialogBoxService;
        this.ncTypeListGridContainer = this.enums.NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeListGenericName = this.enums.NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.ncCaTypeGridContainer = "ncCaTypeGridContainer";
        this.ncTypeListGridData = [];
        this.ncSubscriptionGridContainer = 'ncSubscriptionGridContainer';
        this.ncSubscriptionGridData = [];
        this.ncSubscriptionGridConfig = null;
        this.ncSubscriptionModified = false;
        this.ncSubscriptionModifiedRow = null;
        this.ncSubscriptionSavedRow = null;
        this.keyDataGridContainer = 'keyDataGridContainer';
        this.keyDataGridConfig = null;
        this.keyDataGridData = [];
        this.keyDataCurrentData = [];
        this.keyDataOriginalData = []
        this.keyDataModified = false;
        this.keyDataModifiedRow = null;
        this.keyDataSavedRow = null;
        this.letterDataGridContainer = 'letterDataGridContainer';
        this.letterDataGridConfig = null;
        this.yesAction = () => { angular.element('#warnignMessYesNoNc').modal('hide'); };
        this.noAction = () => { angular.element('#warnignMessYesNoNc').modal('hide'); };
        this.okAction = () => { angular.element('#warningMessNc').modal('hide'); };
        this.ncSubscriptionSaveSuccessAction = null;
        this.focusId = null;
        this.subscriptionIdentifiers = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.vari) {
            this.caTypeListGridConfig = this.getCaTypeListGridConfigs(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                this.vari = this.dataService.returnLanguage();
                this.caTypeListGridConfig = this.getCaTypeListGridConfigs(this.vari);
            });
        }

        this.domain.isShopFloorNc = ($state.current.name.includes('shopfloorexecution'));
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag = (!this.domain.isShopFloorNc);

        this.domain.isNcUpdating = false;
        this.domain.isNcCreating = false;
        this.domain.userHasEditAccess = this.getUserHasEditAccess(this);

        this.setReassignButton();
        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        if (this.objectIsEmpty(this.userData.menuAccessMap.NCfrmNcProcess65) || this.userData.menuAccessMap.NCfrmNcProcess65 == 'N') {
            $state.go(this.$state.previousState.name);
        }

    }

    getUserHasEditAccess(thisScope) {
        if (this.userData.restrictSupplier) {
            return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.PSfrmNcProcess65) && thisScope.userData.menuAccessMap.PSfrmNcProcess65.accessType == 'E');
        } else {
            return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.NCfrmNcProcess65) && thisScope.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'E');
        }
    }

    savePreviousState() {
        this.domain.previousState = this.$state.previousState;
    }

    //Set the header information
    setHeaderInfo(rowData, thisScope) {
        if (rowData) {
            thisScope.revision = rowData.revision;
            thisScope.ncStatus = rowData.ncStatus;
            thisScope.ncType = rowData.ncType;
            thisScope.ncTypeRev = rowData.ncTypeRev;
            thisScope.whoModified = rowData.whoModified;
            thisScope.dateModified = rowData.dateModified;
            thisScope.ncWhoResp = rowData.ncWhoResp;
            thisScope.ncSupplier = rowData.ncSupplier;
            thisScope.siteCode = rowData.siteCode;
            thisScope.businessUnit = rowData.businessUnit;
            thisScope.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn(rowData.modLinkSn) : "";
            thisScope.ncnumber = (rowData.ncNumber ? rowData.ncNumber : rowData.ncnumber);
            thisScope.ncsn = rowData.ncsn;
            thisScope.ncSubscriptionNcsn = rowData.ncsn;
            thisScope.keyDataNcsn = rowData.ncsn;
        }
    }

    emptyHeaderInfo(thisScope) {
        thisScope.revision = "";
        thisScope.ncStatus = "";
        thisScope.ncType = "";
        thisScope.ncTypeRev = "";
        thisScope.whoModified = "";
        thisScope.dateModified = "";
        thisScope.ncWhoResp = "";
        thisScope.ncSupplier = "";
        thisScope.siteCode = "";
        thisScope.businessUnit = "";
        thisScope.modLinkFrom = "";
        thisScope.ncnumber = "";
        thisScope.ncsn = "";
        thisScope.ncSubscriptionNcsn = "";
        thisScope.keyDataNcsn = "";
    }

    setReassignButton() {
        this.domain.setReassignEnabled(
            this.domain.userHasEditAccess &&
            this.Scope.name.indexOf('nclist') == -1 &&
            this.domain.getSelectedListRow() &&
            this.domain.getSelectedListRow().isNcViewOnly == false &&
            this.domain.getSelectedListRow().ncStatus != 'CLS');
    }

    getPwadmin() {
        let params = {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getNcPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.domain.setPwadmin(data.data.ncPwAdmin);
                    this.getCAPwadmin();
                }
            });
    }

    getCAPwadmin() {
        let params = {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getCaPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data.data);
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.caPwadmin = data.data.caPwadmin;
            }
        });
    }

    getPaddedSn(ncsn) {
        if (ncsn != null) {
            let padding = "00000000";
            let paddedNcsn = padding.substring(ncsn.toString().length) + ncsn;
            return paddedNcsn;
        } else {
            return "";
        }
    }

    navigateToIdentification(params, reload) {
        // this.$state.go('app.nonconformance.ncidentification', params);
        this.navigateToPage('ncidentification', params, reload);
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getNc(row) {
        if (row) {
            if (!row.isNcViewOnly) {
                row.isNcViewOnly = (
                    !this.domain.userHasEditAccess ||
                    !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC)) ? true : false;
                // ((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC))? true : false;
            }
            let request = {
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "ncsn": row.ncsn,
                "ncnumber": row.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode": this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly": row.isNcViewOnly
            };
            return this.dataService.getNcRecord(request);
        }
    }

    getNCLine(lines, currentLetter) {
        if (currentLetter != '') {
            if (lines && lines.length > 0) {
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].ncLetter === currentLetter) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getNCLineIndex(lines, currentLetter) {
        if (lines && lines.length > 0) {
            for (let i = 0; i < lines.length; i++) {
                if (lines[i].ncLetter === currentLetter) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    getNumberFromLetter(letter) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getHighestNCLine(lines) {
        if (lines && lines.length > 0) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].ncLetter) > this.getNumberFromLetter(lines[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return lines[largestNCLineIndex];
        }
        return {};
    }

    getMessageOrException(message) {
        if (message) {
            if (message.indexOf("exception") >= 0) {
                return message;
            } else {
                return this.vari[0][message];
            }
        } else {
            return null;
        }
    }

    unlockNc(ncsn, cleanup, hideLoadPanel) {
        // if ( this.domain.lockedNcsn != 0 ) {
        if (ncsn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId": this.userData.loginId,
                "ncsn": ncsn,
                "moduleCode": "NC"
            };

            this.dataService.unlockNc(params, cleanup, hideLoadPanel);
            this.domain.lockedNcsn = 0;
        }
    }

    lockNc(ncsn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "ncsn": ncsn,
        };

        this.dataService.nonconformanceLock(params);
        this.domain.lockedNcsn = ncsn;
    }

    saveAndCleanup(request, cleanup) {
        this.ncDataWasSaved();
        return this.dataService.saveAndCleanupNc(request, cleanup);
    }

    processReport() {
        angular.element('#processReport').modal('show');
    }

    downloadReport(reportType) {
        if (this.validateRequestData()) {
            let form = this.constructDownloadForm(reportType);
            form.submit();
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        //Todo
        if (!this.ncsn || !this.userData.businessUnit) {
            $log.info("Select Nonconformance before continue.");
            isValid = false;
            // this.warningMessage = "Select Nonconformance before continuing.";
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    constructDownloadForm(reportType) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "nc/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport() {
        let params = {};
        params.ncsn = this.ncsn;
        params.businessUnit = this.userData.businessUnit;
        return params;
    }

    isEditingRecord() {
        return (this.domain.currentGridResults && (this.domain.isNcUpdating || this.domain.isNcCreating));
    }
    allowPrev() {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentNcRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentNcRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    allowReverse() {
        let row = this.domain.getSelectedListRow();
        if (!row || this.domain.isNCOnHold()) {
            return false;
        }
        if (row.ncStatus === 'NEW' || row.ncStatus === 'VD') {
            return false;
        }
        if ((this.domain.getPwadmin().alwRvrsRvsCls !== 'T' || (this.domain.ncData && this.domain.ncData.ncTypeObject && this.domain.ncData.ncTypeObject.alwRvrsFromCls !== 'T')) && row.ncStatus === 'CLS') {
            return false;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WCL' &&
            !(this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WA' &&
            !(this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WD' &&
            !(this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WCA' &&
            !(this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && (row.ncStatus === 'SPR' || row.ncStatus === 'WPD') &&
            !(this.checkCurrentPage('discrepancy') || this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsCls === 'T' && row.ncStatus === 'CLS' &&
            !(this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) &&
            this.domain.getNcData() && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    allowSubscription() {
        return !this.domain.isNCOnHold() && this.ncSubscriptionNcsn && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwadmin().allowSubscribeAllLogin === 'T');
    }

    allowModifyKeyData() {
        return !this.domain.isNCOnHold() && this.keyDataNcsn && this.domain.getPwadmin().allowEditKeyData === 'T' && (this.domain.ncData && this.domain.ncData.seralized);
    }

    allowPrintLabel() {
        return (
            !this.domain.isNCOnHold() &&
            this.keyDataNcsn &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncTypeObject &&
            (this.domain.getNcData().ncTypeObject.printLabels === 'T')
        );
    }

    allowPrintReport() {
        return (
            this.domain.getPwadmin() &&
            (this.domain.getPwadmin().alwProcessRptPrint == 'T')
        );
    }

    checkCurrentPage(pageName) {
        return this.$state.current.name.indexOf(pageName) != -1;
    }

    canDelete() {
        return false;
    }

    canCreate() {
        //aef 8/7/2018
        //added (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType')) ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false)
        //this is for when we are coming from shop floor:
        //since the nc tab should always be available, but the create button should be disabled if the current record launchExternalType != "N"
        //if this is not coming from shop floor, just default allowNcCreation to "true"
        let allowNcCreation = false;
        if (this.domain.isShopFloorNc) {
            allowNcCreation = (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false);
        } else {
            allowNcCreation = true;
        }
        return (this.domain.userHasEditAccess && this.domain.getPwadmin().allowDocumentCreation == 'T' && !this.isEditingRecord() && this.domain.externalCreateFlag && allowNcCreation);
    }

    saveOrCancelData() {
        return this.isEditingRecord();
    }

    cancelChanges() {
        if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getSelectedListRow()) {
            this.domain.isNcUpdating = false;
            this.domain.isNcCreating = false;
            this.domain.isNcCreateInit = false;
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
            this.ncscope.$broadcast('NC_RECORD_CHANGED');
        } else {
            this.domain.clear();
            this.domain.isNcUpdating = false;
            this.domain.isNcCreating = false;
            this.domain.isNcCreateInit = false;
            this.navigateToPage('nclist');
        }
    }

    prevRecord() {
        this.navigateNcRecord(-1);
    }

    nextRecord() {
        this.navigateNcRecord(1);
    }

    firstRecord() {
        this.navigateNcRecord(0);
    }

    lastRecord() {
        this.navigateNcRecord(this.domain.currentGridResults.length);
    }

    navigateNcRecord(indexMove) {
        if (this.domain.currentGridResults) {
            if (indexMove == 0) {
                this.selectNcGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults.length - 1) {
                this.selectNcGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectNcGridRow(this.domain.currentNcRecordIndex + indexMove);
            }
        }
    }

    selectNcGridRow(index) {
        if (index > -1) {
            this.unlockNc(this.domain.selectedListRow.ncsn);
            this.domain.currentNcRecordIndex = index;
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
        }
    }

    saveData() {
        this.scope.$broadcast('NC_RECORD_SAVE');
    }

    process() {
        this.scope.$broadcast('NC_RECORD_PROCESS');
    }

    childNcCreationDone() {
        this.dataService.childNcCreating = false;
        this.$state.go(this.dataService.priviousState);
    }

    setRecord(record, scope) {
        if (record) {
            this.domain.setSelectedListRow(record);
            this.setReassignButton();

            let request = {
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "ncsn": record.ncsn,
                "ncnumber": record.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode": this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly": record.isNcViewOnly
            };
            this.dataService.getNcRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data.data);
                        this.setHeaderInfo(data.data.ncRecord, scope);
                        this.ncscope.$broadcast('NC_RECORD_CHANGED');
                    }
                });
        }
    }

    createNc() {
        if (this.domain.isShopFloorNc) {
            this.checkClockOn();
        } else {
            this.ncTypeListGridConfig = this.getNcTypeListGridConfigs(this.ncTypeListGridContainer);
            let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
            let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating NC from RI should assign RI, NC from IP = IP, etc. Only use NC when we're doing a failchaing (creating child NC from existing NC)

            this.nonconformanceservice.getNcTypeList(modLinkFrom, typeSrClass)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        this.ncTypeListGridData = data.ncTypeList;
                        this.domain.isNcCreating = true;
                        this.domain.isNcCreateInit = true;
                        angular.element('#NcTypeSelect').modal('show');
                    }
                });
        }
    }

    targetNcStatusForPage() {
        if (this.checkCurrentPage('identification')) {
            return 'NEW';
        } else if (this.checkCurrentPage('discrepancy')) {
            return 'NEW';
        } else if (this.checkCurrentPage('causecorrectiveaction')) {
            return 'WCA';
        } else if (this.checkCurrentPage('disposition')) {
            return 'WD';
        } else if (this.checkCurrentPage('approvals')) {
            return 'WA';
        } else if (this.checkCurrentPage('closure')) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseNc() {
        if (this.isEditingRecord()) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element('#warningMessNc').modal('show');
            return;
        }
        this.documentReversalNcStatus = this.targetNcStatusForPage();
        if (this.documentReversalNcStatus) {
            $('#documentReversalComments').html('');
            this.documentReversalAskComments = this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T';
            angular.element('#documentReversalMess').modal('show');
        }
    }

    warningClickOk() {
        let okAction = this.okAction;
        this.okAction = () => { angular.element('#warningMessNc').modal('hide'); };
        okAction();
    }

    clickWarningYes() {
        let yesAction = this.yesAction;
        this.yesAction = () => { angular.element('#warningMessYesNoNc').modal('hide'); };
        yesAction();
    }

    clickWarningNo() {
        let noAction = this.noAction;
        this.noAction = () => { angular.element('#warningMessYesNoNc').modal('hide'); };
        noAction();
    }

    documentReversalClickRestore() {
        $('#documentReversalComments').html('');
    }

    documentReversalClickOk() {
        let comments = $('#documentReversalComments').html();
        if (this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T') {
            if (this.domain.getNcData().ncTypeObject.forceReverseComment === 'T' && comments.trim() === '') {
                this.warningMessage = this.vari[0].PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING;
                this.okAction = () => {
                    setTimeout(() => { $('#documentReversalComments').focus(); }, 0);
                    angular.element('#warningMessNc').modal('hide');
                }
                angular.element('#warningMessNc').modal('show');
                return;
            } else {
                angular.element('#documentReversalMess').modal('hide');
            }
        } else {
            angular.element('#documentReversalMess').modal('hide');
        }
        this.doReverseNc(comments);
    }

    documentReversalClickCancel() {
    }

    doReverseNc(comments) {
        let documentReversalNcStatus = this.targetNcStatusForPage();
        if (documentReversalNcStatus) {
            let selectedListRow = this.domain.getSelectedListRow();
            let params = {
                ncsn: selectedListRow.ncsn,
                businessUnit: selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                loginId: this.userData.loginId,
                newNcStatus: documentReversalNcStatus,
                comments: comments
            }
            this.nonconformanceservice.reverseNc(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    let params1 = {
                        "loginId": this.userData.loginId,
                        "businessUnit": this.userData.businessUnit,
                        "ncsn": this.ncsn,
                        "securityGroups": this.userData.securityGroups,
                    };
                    this.dataService.getNcRecord(params1).then(data1 => {
                        if (data1.data.message) {
                            this.warningMessage = this.vari[0][data1.data.message] ? this.vari[0][data1.data.message] : data1.data.message;
                            angular.element('#warningMessNc').modal('show');
                        } else {
                            this.domain.setNcData(data1.data);
                            let ncData = this.domain.getNcData();
                            this.updateWithNcRecord(ncData.ncRecord);
                            this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
                            this.domain.setProcessEnabled();

                        }
                    });
                    selectedListRow.ncStatus = documentReversalNcStatus;
                    this.ncStatus = documentReversalNcStatus;
                }
            });
        }
    }

    updateWithNcRecord(ncRecord) {
        if (ncRecord) {
            this.setHeaderInfo(ncRecord, this.ncscope.$parent.vm);
            let row = {
                "ncsn": ncRecord.ncsn,
                "businessUnit": ncRecord.businessUnit,
                "ncSupplier": ncRecord.ncSupplier,
                "siteCode": ncRecord.siteCode,
                "ncNumber": ncRecord.ncnumber,
                "ncType": ncRecord.ncType,
                "ncStatus": ncRecord.ncStatus,
                "ncPartNumber": ncRecord.ncPn,
                "ncDateCreated": ncRecord.ncDateCreat ? this.frmtDateToDate(ncRecord.ncDateCreat) : null,
                "ncDateClosed": ncRecord.ncDateCls ? this.frmtDateToDate(ncRecord.ncDateCls) : null,
                "ncSummary": ncRecord.ncSummary,
                "ncPo": ncRecord.ncPo,
                "ncLn": ncRecord.ncLn,
                "releaseNum": ncRecord.releaseNum,
                "isNcViewOnly": false
            };
            let ncList = this.domain.getNcList();
            ncList[this.domain.currentNcRecordIndex] = row;
            this.domain.setNcList(ncList);
            this.domain.currentGridResults[this.domain.currentNcRecordIndex] = row;
            this.domain.setSelectedListRow(row);
        }
    }

    addNewNcRecord(ncRecord) {
        if (ncRecord) {
            this.setHeaderInfo(ncRecord, this.ncscope.$parent.vm);
            let row = {
                "ncsn": ncRecord.ncsn,
                "businessUnit": ncRecord.businessUnit,
                "ncSupplier": ncRecord.ncSupplier,
                "siteCode": ncRecord.siteCode,
                "ncNumber": ncRecord.ncnumber,
                "ncType": ncRecord.ncType,
                "ncStatus": ncRecord.ncStatus,
                "ncPartNumber": ncRecord.ncPn,
                "ncDateCreated": ncRecord.ncDateCreat ? this.frmtDateToDate(ncRecord.ncDateCreat) : null,
                "ncDateClosed": ncRecord.ncDateCls ? this.frmtDateToDate(ncRecord.ncDateCls) : null,
                "ncSummary": ncRecord.ncSummary,
                "ncPo": ncRecord.ncPo,
                "ncLn": ncRecord.ncLn,
                "releaseNum": ncRecord.releaseNum,
                "isNcViewOnly": false
            };
            let ncList = this.domain.getNcList();
            ncList.push(row);
            this.domain.setNcList(ncList);
            this.domain.currentGridResults.push(row);
            this.domain.currentNcRecordIndex = this.domain.currentGridResults.length - 1;
            this.domain.setSelectedListRow(row);
        }
    }

    getNcTypeListGridConfigs(containerName) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getNcTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var dataGrid = getGridInstance(containerName);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                self.ncTypeSelectOkClick(containerName);
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch (e.jQueryEvent.key) {
                case "Enter":
                    e.handled = true;
                    self.ncTypeSelectOkClick(containerName);
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#NcTypeSelect').modal('hide');
                    break;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, containerName, self.ncTypeListGenericName);
        return gridConfig;
    }

    getNcTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption": lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption": lang.NC_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption": lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    ncTypeSelectOkClick(containerName) {
        $log.info('Submit NC type');
        let dataGrid = getGridInstance(containerName);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        let pass = true;

        if (selectedRows.length > 0) {
            if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
                this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
            }
            if (this.domain.getPwadmin().allowViewWdPriorToWcl == 'F') {
                $('#ncDisposition').hide();
            }
            let ncType = selectedRows[0];
            this.domain.setSelectedListRow(null);
            this.domain.clear();
            angular.element('#NcTypeSelect').modal('hide');

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorNc) {
                if (ncType.forceSerialUse == 'T' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.domain.isNcCreating = false;
                    this.warningMessage = this.vari[0].NC_REQUIRES_SERIAL_NUMBERS;
                    angular.element('#warningMessNc').modal('show');
                }
            }
            if (pass) {
                this.domain.isNcCreateInit = true;
                this.domain.setNcType(ncType);
                this.navigateToIdentification(null, true);
            }
        }
    }

    ncTypeSelectCancelClick() {
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = this.$state.current.name;
        if (pagePath.indexOf('app.nonconformance') != -1) {
            pagePath = 'app.nonconformance.' + pageName;
        } else {
            pagePath = 'app.shopfloorexecution.sfenonconformance.sfe' + pageName;
        }
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": pagePath });
        } else {
            this.$state.go(pagePath, params);
        }
    }

    isProcessEnabled() {
        if (this.domain.isNcUpdating) {
            return false;
        }
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled() {
        return this.domain.getReassignEnabled();
    }

    reassignNcPrompt() {
        this.ncRecord = this.domain.getNcData();
        this.ncType = this.domain.getNcType();
        if (!this.isNullOrEmpty(this.ncRecord.ncsn)) {
            if (this.userData.restrictSupplier && this.defaultContacts.length == 0) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element('#warningMessNc').modal('show');
            } else {
                angular.element('#reassignModel').modal('show');
                openReassignModal(this.ncType, this, "NC");
            }
        }
    }

    reassignNc(newWhoResp, reassignComntText) {
        if (!this.isNullOrEmpty(this.ncRecord.ncsn)) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplierNumber": this.ncRecord.ncSupplier,
                "ncsn": this.ncRecord.ncsn,
                "reassignComntText": reassignComntText ? reassignComntText : null,
                "newNcWhoResp": newWhoResp,
                "isSupplier": this.userData.restrictSupplier ? true : false
            };
            this.dataService.reassignNc(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    // this.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                    this.domain.ncData.ncRecord = data.data.ncRecord;
                    this.setHeaderInfo(data.data.ncRecord, this);
                    this.warningMessage = this.vari[0].NC_REASSIGNED_TO + " " + data.data.ncRecord.ncWhoResp;
                    this.ncscope.$broadcast('NC_RECORD_CHANGED');
                }
            });
        } else {
            this.warningMessage = this.vari[0].SAVE_NC_FIRST;
            angular.element('#warningMessNc').modal('show');
        }
    }

    ncDataWasSaved() {
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
        this.domain.isNcUpdating = false;
        this.domain.ncTypeModified = false;
        if (this.domain.externalDomain) {
            this.domain.externalDomain.refreshData = true;
        }
    }

    fullScreenModal() {
        if (angular.element('#pageContent').hasClass("no-margin")) {
            angular.element("#stickySidebar").show();
            angular.element("#shopFloorUiTop").show();
            angular.element('#pageContent').removeClass("no-margin");
            if (this.$state.current.name.includes("app.shopfloorexecution.sfenonconformance")) {
                showFirstPane("ShopFloorSplitter");
            }
        } else {
            angular.element("#stickySidebar").hide();
            angular.element("#shopFloorUiTop").hide();
            angular.element('#pageContent').addClass("no-margin");
            if (this.$state.current.name.includes("app.shopfloorexecution.sfenonconformance")) {
                hideFirstPane("ShopFloorSplitter");
            }
        }
    }

    ncTypeSelectCreate() {
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs(this.ncTypeListGridContainer);
        let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
        let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating NC from RI should assign RI, NC from IP = IP, etc. Only use NC when we're doing a failchaing (creating child NC from existing NC)

        this.nonconformanceservice.getNcTypeList(modLinkFrom, typeSrClass)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    this.domain.isNcCreating = true;
                    angular.element('#NcTypeSelect').modal('show');
                }
            });
    }

    checkClockOn() {
        runClockOn(this.userData.loginId, this.domain.externalDomain, this).then(result => {
            $log.info("checkClockOn: ", result.clockedOn);
            if (result.clockedOn) {
                this.getClockState();
            }
            this.ncTypeSelectCreate();
        });
    }

    getClockState() {
        let self = this;
        this.clockStatePromise = this.dataService.getSfeClockState().then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element('#warningMessNc').modal('show');
            } else {
                self.domain.sfeClockState = data.data.clock;
                self.domain.externalDomain.sfeClockState = data.data.clock;
            }
        });
    }

    showNcSubscription() {
        if (this.ncSubscriptionNcsn) {
            if (!this.ncSubsriptionGridConfig) {
                this.ncSubscriptionGridConfig = this.getNcSubscriptionGridConfig();
            }
            this.ncSubscriptionModified = false;
            this.ncSubscriptionModifiedRow = null;
            this.ncSubscriptionSavedRow = null;
            let params = {
                ncsn: this.ncSubscriptionNcsn,
                businessUnit: this.userData.businessUnit
            };
            this.nonconformanceservice.getNcSubscriptionList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    this.ncSubscriptionGridData = data.subscriptions;
                    angular.element('#ncSubscriptionModal').modal('show');
                }
                getGridInstance(this.ncSubscriptionGridContainer).refresh();
            });
        }
    }

    ncSubscriptionClickOk() {
        this.ncSubscriptionSaveSuccessAction = () => {
            angular.element('#ncSubscriptionModal').modal('hide');
        };
        this.saveNcSubscription();
    }

    ncSubscriptionClickCancel() {
        angular.element('#ncSubscriptionModal').modal('hide');
    }

    getFilteredNcSubscriptionData() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { dataField: "" };

            let query = dx.data.query(this.ncSubscriptionGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getNcSubscriptionGridConfig() {
        this.subscriptionIdentifiers = [];
        let params = {
            subscriptionIdent: null,
            subscriptionDesc: null,
            rStatus: 'A',
            businessUnit: this.userData.businessUnit,
            includeChild: false
        };
        this.nonconformanceservice.getSubscriptionIdentifierList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessNc').modal('show');
            } else {
                this.subscriptionIdentifiers = [];
                for (let subscriptionIdentifier of data.subscriptionIdentifierList) {
                    this.subscriptionIdentifiers.push(subscriptionIdentifier);
                }
            }
        });
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceservice.getNcSubscriptionGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            mode: 'cell',
            allowUpdating: this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
                this.domain.getPwadmin().allowSubscribeAllLogin === 'T'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.ncSubscriptionModified && !this.ncSubscriptionSavedRow) {
                this.ncSubscriptionSavedRow = e.oldData;
            }
            e.newData.subscriptionIdent = e.newData.subscriptionIdent ? e.newData.subscriptionIdent.toUpperCase() : null;
            e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
        };
        gridConfig.onRowInserting = (e) => {
            if (e.newData.loginId) {
                e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.ncSubscriptionModified = true;
                this.ncSubscriptionModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.ncSubscriptionModified && (e.row.data.ncsn != this.ncSubscriptionModifiedRow.ncsn ||
                    e.row.data.loginId != this.ncSubscriptionModifiedRow.loginId ||
                    e.row.data.ncSubscriptionRelationPk != this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk)) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginId') {
                    e.editorElement.addClass("lowercase");
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
                        this.domain.getPwadmin().allowSubscribeAllLogin !== 'T') {
                        e.editorOptions.disabled = true;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        this.domain.getPwadmin().allowSubscribeAllLogin !== 'T') {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorElement.addClass('uppercase');
                        e.editorOptions.maxLength = 30;
                        this.columnValueChanged(e, 'subscriptionIdent');
                    }
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
            $.each(columns, (index_, col) => {
                if (col.dataField === 'loginId') {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        this.domain.getPwadmin().allowSubscribeAllLogin === 'T') {
                        col.cellTemplate = (container, options) => {
                            if (options.data.loginId) {
                                container.append(`${options.data.loginId} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.ncscope));
                        };
                    }
                } else if (col.dataField === 'subscriptionIdent') {
                    col.lookup = {
                        "dataSource": options => {
                            let dataSourceConfiguration = {
                                store: this.subscriptionIdentifiers
                            };
                            return dataSourceConfiguration;
                        },
                        valueExpr: 'subscriptionIdent',
                        displayExpr: 'subscriptionIdent'
                    };
                }
            });
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
        };
    }

    allowNcSubscriptionFirst() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        let keys;
        if (dataGrid) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return this.getFilteredNcSubscriptionData().length > 0;
        }
    }

    allowNcSubscriptionPrev() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        let keys;
        if (dataGrid) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return false;
        }
    }

    allowNcSubscriptionNext() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        let keys;
        if (dataGrid) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredNcSubscriptionData().length - 1;
        } else {
            return false;
        }
    }

    allowNcSubscriptionLast() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        let keys;
        if (dataGrid) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        } if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredNcSubscriptionData().length - 1;
        } else {
            return this.getFilteredNcSubscriptionData().length > 0;
        }
    }

    canCreateNcSubscription() {
        if (!this.ncSubscriptionModified && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                for (let row of this.ncSubscriptionGridData) {
                    if (this.userData.loginId === row.loginId) {
                        return false;
                    }
                }
            }
            return true;
        } else {
            return false;
        }
    }

    canDeleteNcSubscription() {
        if (!this.ncSubscriptionModified && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
            if (dataGrid) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0) {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                        let index = dataGrid.getRowIndexByKey(keys[0]);
                        let row = this.getFilteredNcSubscriptionData()[index];
                        if (row) {
                            return row.loginId === this.userData.loginId;
                        }
                    } else {
                        return this.domain.getPwadmin().allowSubscribeAllLogin === 'T';
                    }
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    canSaveNcSubscription() {
        return this.ncSubscriptionModified && this.ncSubscriptionModifiedRow.loginId && this.ncSubscriptionModifiedRow.subscriptionIdent;
    }

    canCancelNcSubscription() {
        return this.ncSubscriptionModified;
    }

    canClickDone() {
        if ((this.domain.getNcData() && this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.modLinkSn && this.domain.getNcData().ncRecord.modLinkFrom == 'NC') || (this.domain.previousState && ((this.domain.previousState.url == "/sfetcmanageindentureconfig") || (this.domain.previousState.url == "/sfetcmanageindenturenc")))) {
            return true;
        } else {
            return false;
        }
    }

    onDoneClick() {
        if (this.domain.previousState) {
            let params = {};
            let stateToGo = this.domain.previousState.name;
            this.$state.go(stateToGo, params);
        } else {
            let params = { 'ncsn': this.domain.getNcData().ncRecord.modLinkSn };
            let stateToGo = 'app.nonconformance.ncidentification';
            this.$state.go(stateToGo, params);
        }
    }

    firstNcSubscription() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevNcSubscription() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextNcSubscription() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastNcSubscription() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredNcSubscriptionData().length - 1), false);
    }

    createNcSubscription() {
        if (this.canCreateNcSubscription()) {
            let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
            let ncSubscription = {
                ncsn: this.ncSubscriptionNcsn,
                subscriptionIdent: '',
                loginId: '',
                firstName: '',
                lastName: '',
                deptNum: '',
                deptName: '',
                personnelTitle: '',
                phone: '',
                phoneExtension: '',
                email: '',
                dateModified: null,
                whoModified: '',
                ncSubscriptionRelationPk: 0,
                businessUnit: this.userData.businessUnit
            };
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                for (let row of this.ncSubscriptionGridData) {
                    if (row.loginId === this.userData.loginId) {
                        this.warningMessage = this.vari[0].DUPLICATE_SUBSCRIBED_LOGIN_FOR_NS;
                        angular.element('#warningMessNc').modal('show');
                        return;
                    }
                }
                ncSubscription.loginId = this.userData.loginId;
            }
            this.ncSubscriptionGridData.push(ncSubscription);
            this.ncSubscriptionModified = true;
            this.ncSubscriptionModifiedRow = ncSubscription;
            this.ncSubscriptionSavedRow = null;
            dataGrid.refresh();
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredNcSubscriptionData().length - 1), false);
        }
    }

    deleteNcSubscription() {
        if (this.canDeleteNcSubscription()) {
            let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredNcSubscriptionData();
                let row = rows[rowIndex];
                let params = {
                    ncsn: row.ncsn,
                    loginId: row.loginId,
                    businessUnit: row.businessUnit ? row.businessUnit : this.userData.businessUnit
                };
                this.nonconformanceservice.deleteNcSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessNc').modal('show');
                        return;
                    } else {
                        for (let i = 0; i < this.ncSubscriptionGridData.length; i++) {
                            if (this.ncSubscriptionGridData[i].loginId == row.loginId) {
                                this.ncSubscriptionGridData.splice(i, 1);
                                return;
                            }
                        }
                    }
                });
            }
        }
    }

    saveNcSubscription() {
        if (this.canSaveNcSubscription()) {
            if (this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk === 0) {
                let params = {
                    relation: {
                        ncSubscriptionRelationPk: 0,
                        ncsn: this.ncSubscriptionModifiedRow.ncsn,
                        loginid: this.ncSubscriptionModifiedRow.loginId,
                        businessUnit: this.ncSubscriptionModifiedRow.businessUnit,
                        subscriptionIdent: this.ncSubscriptionModifiedRow.subscriptionIdent
                    },
                    businessUnit: this.userData.businessUnit
                };
                this.nonconformanceservice.saveNcSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessNc').modal('show');
                    } else {
                        let ncsn = this.ncSubscriptionModifiedRow.ncsn;
                        let loginId = this.ncSubscriptionModifiedRow.loginId;
                        let businessUnit = this.ncSubscriptionModifiedRow.businessUnit;
                        this.ncSubscriptionModified = false;
                        this.ncSubscriptionModifiedRow = null;
                        this.ncSubscriptionSavedRow = null;
                        if (this.ncSubscriptionSaveSuccessAction) {
                            this.ncSubscriptionSaveSuccessAction();
                            this.ncSubscriptionSaveSuccessAction = null;
                        } else {
                            this.getNcSubscription(ncsn, loginId, businessUnit);
                        }
                    }
                });
            } else {
                let params = {
                    ncSubscriptionRelationPk: this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk,
                    loginId: this.ncSubscriptionModifiedRow.loginId,
                    subscriptionIdent: this.ncSubscriptionModifiedRow.subscriptionIdent,
                    businessUnit: this.userData.businessUnit
                };
                this.nonconformanceservice.updateNcSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessNc').modal('show');
                    } else {
                        let ncsn = this.ncSubscriptionModifiedRow.ncsn;
                        let loginId = this.ncSubscriptionModifiedRow.loginId;
                        let businessUnit = this.ncSubscriptionModifiedRow.businessUnit;
                        this.ncSubscriptionModified = false;
                        this.ncSubscriptionModifiedRow = null;
                        this.ncSubscriptionSavedRow = null;
                        if (this.ncSubscriptionSaveSuccessAction) {
                            this.ncSubscriptionSaveSuccessAction();
                            this.ncSubscriptionSaveSuccessAction = null;
                        } else {
                            this.getNcSubscription(ncsn, loginId, businessUnit);
                        }
                    }
                })
            }
        } else if (this.ncSubscriptionModified && !this.ncSubscriptionModifiedRow.loginId) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_LOGIN_ID;
            this.ncSubscriptionSaveSuccessAction = null;
            this.okAction = () => {
                let rows = this.getFilteredNcSubscriptionData();
                angular.element('#warningMessNc').modal('hide');
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].ncSubscriptionRelationPk === this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk) {
                        getGridInstance(this.ncSubscriptionGridContainer).editCell(i, 'loginId');
                        break;
                    }
                }
            };
            angular.element('#warningMessNc').modal('show');
        } else if (this.ncSubscriptionModified && !this.ncSubscriptionModifiedRow.subscriptionIdent) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_SUBSCRIPTION_IDENTIFIER;
            this.ncSubscriptionSaveSuccessAction = null;
            this.okAction = () => {
                let rows = this.getFilteredNcSubscriptionData();
                angular.element('#warningMessNc').modal('hide');
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].ncSubscriptionRelationPk === this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk) {
                        getGridInstance(this.ncSubscriptionGridContainer).editCell(i, 'subscriptionIdent');
                        break;
                    }
                }
            };
            angular.element('#warningMessNc').modal('show');
        } else {
            if (this.ncSubscriptionSaveSuccessAction) {
                this.ncSubscriptionSaveSuccessAction();
                this.ncSubscriptionSaveSuccessAction = null;
            }
        }
    }

    cancelNcSubscriptionChanges() {
        if (this.canCancelNcSubscription()) {
            if (this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk === 0) {
                this.ncSubscriptionGridData.splice(this.ncSubscriptionGridData.length - 1, 1);
            } else if (this.ncSubscriptionSavedRow) {
                for (let i = 0; i < this.ncSubscriptionGridData.length; i++) {
                    if (this.ncSubscriptionGridData[i].ncSubscriptionRelationPk === this.ncSubscriptionSavedRow.ncSubscriptionRelationPk) {
                        this.ncSubscriptionGridData[i] = this.ncSubscriptionSavedRow;
                    }
                }
            }
            this.ncSubscriptionModified = false;
            this.ncSubscriptionModifiedRow = null;
            this.ncSubscriptionSavedRow = null;
        }
    }

    getNcSubscription(ncsn, loginId, businessUnit) {
        let params = {
            ncsn: ncsn,
            loginId: loginId,
            businessUnit: businessUnit
        };
        this.nonconformanceservice.getNcSubscriptionList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessNc').modal('show');
            } else {
                if (data.subscriptions.length > 0) {
                    for (let i = 0; i < this.ncSubscriptionGridData.length; i++) {
                        if (this.ncSubscriptionGridData[i].ncsn === data.subscriptions[0].ncsn &&
                            this.ncSubscriptionGridData[i].loginId === data.subscriptions[0].loginId &&
                            this.ncSubscriptionGridData[i].businessUnit === data.subscriptions[0].businessUnit) {
                            this.ncSubscriptionGridData[i] = data.subscriptions[0];
                            break;
                        }
                    }
                }
            }
        });
    }

    showModifyKeyData() {
        if (this.keyDataNcsn) {
            if (!this.keyDataGridConfig) {
                this.keyDataGridConfig = this.getKeyDataGridConfig();
            }
            this.keyDataGridData = [];
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
            let params = {
                ncsn: this.keyDataNcsn,
                businessUnit: this.userData.businessUnit
            };
            this.nonconformanceservice.getNcKeyData(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    for (let i = 0; i < data.keyData.length; i++) {
                        data.keyData[i].index = i;
                    }
                    this.keyDataOriginalData = angular.copy(data.keyData);
                    this.keyDataCurrentData = angular.copy(data.keyData);
                    this.keyDataGridData = data.keyData;
                    angular.element('#modifyKeyDataModal').modal('show');
                }
            });
        }
    }

    modifyKeyDataClickOk() {
        this.saveKeyData();
        for (let row of this.keyDataCurrentData) {
            if (row.fromHost) {
                this.warningMessage = this.vari[0].FROM_HOST_WARNING;
                this.yesAction = () => {
                    angular.element('#warningMessYesNoNc').modal('hide')
                    this.warningMessage = this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
                    this.okAction = () => {
                        angular.element('#warningMessNc').modal('hide');
                        this.saveKeyDataToDb();
                    }
                    angular.element('#warningMessNc').modal('show');
                };
                angular.element('#warningMessYesNoNc').modal('show')
                return;
            }
        }
        this.warningMessage = this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
        this.okAction = () => {
            angular.element('#warningMessNc').modal('hide');
            this.saveKeyDataToDb();
        };
        angular.element('#warningMessNc').modal('show');
    }

    modifyKeyDataClickCancel() {
        angular.element('#modifyKeyDataModal').modal('hide');
    }

    getFilteredKeyDataGridData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { dataField: "" };

            let query = dx.data.query(this.keyDataGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getKeyDataGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceservice.getKeyDataGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            mode: 'cell',
            allowUpdating: true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.keyDataModified && !this.keyDataSavedRow) {
                this.keyDataSavedRow = e.oldData;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.keyDataModified = true;
                this.keyDataModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.keyDataModified && e.row.data.index != this.keyDataModifiedRow.index) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        return gridConfig;
    }

    allowKeyDataFirst() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }

    }

    allowKeyDataPrev() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataNext() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataLast() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    canSaveKeyData() {
        return this.keyDataModified;
    }

    canCancelKeyData() {
        return this.keyDataModified;
    }

    firstKeyData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevKeyData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextKeyData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastKeyData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredKeyDataGridData().length - 1), false);
    }

    saveKeyData() {
        if (this.canSaveKeyData()) {
            for (let i = 0; i < this.keyDataCurrentData.length; i++) {
                if (this.keyDataCurrentData[i].index === this.keyDataModifiedRow.index) {
                    this.keyDataCurrentData[i] = angular.copy(this.keyDataModifiedRow);
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
        }
    }

    cancelKeyDataChanges() {
        if (this.canCancelKeyData()) {
            if (this.keyDataModifiedRow.ncSubscriptionRelationPk === 0) {
                this.keyDataGridData.splice(this.keyDataGridData.length - 1, 1);
            } else if (this.keyDataSavedRow) {
                for (let i = 0; i < this.keyDataGridData.length; i++) {
                    if (this.keyDataGridData[i].index === this.keyDataSavedRow.index) {
                        this.keyDataGridData[i] = this.keyDataSavedRow;
                    }
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
        }
    }

    saveKeyDataToDb() {
        let params = {
            updates: [],
            businessUnit: this.userData.businessUnit
        };
        for (let row1 of this.keyDataOriginalData) {
            for (let row2 of this.keyDataCurrentData) {
                if (row1.index === row2.index) {
                    let different = false;
                    for (let name of Object.getOwnPropertyNames(row1)) {
                        if (row1[name] !== row2[name]) {
                            different = true;
                            break;
                        }
                    }
                    if (different) {
                        let saveRow = {
                            ncsn: row2.ncsn,
                            oldSerialNum: row1.serialNum,
                            newSerialNum: row2.serialNum,
                            dateCode: row2.dateCode,
                            heatCode: row2.heatCode,
                            lotCode: row2.lotCode,
                            traceCode: row2.traceCode
                        };
                        params.updates.push(saveRow);
                    }
                    break;
                }
            }
        }
        console.log(`STUFF: ${JSON.stringify(params)}`);
        this.nonconformanceservice.updateNcKeyData(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessNc').modal('show');
            } else {
                this.scope.$broadcast('NC_MODIFY_KEY_DATA_UPDATED');
                angular.element('#modifyKeyDataModal').modal('hide');
            }
        });
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.ncWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    openLoginIdFindForm(rowIndex) {
        if (!this.ncSubscriptionModified || this.getFilteredNcSubscriptionData()[rowIndex].ncSubscriptionRelationPk == this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk) {
            this.loginIdRowIndex = rowIndex;
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }
    }

    /**Called when user click on Add Data segment from NC Type setup */
    addDataSegment() {
        let findFormParams = {
            appliesTo: "NC"
        }
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
            dataGrid.byKey(dataGrid.getKeyByRowIndex(this.loginIdRowIndex)).then(data => {
                for (let i = 0; i < this.ncSubscriptionGridData.length; i++) {
                    if (this.ncSubscriptionGridData[i].ncSubscriptionRelationPk === data.ncSubscriptionRelationPk) {
                        if (!this.ncSubscriptionModifiedRow) {
                            this.ncSubscriptionModified = true;
                            this.ncSubscriptionModifiedRow = this.ncSubscriptionGridData[i];
                        }
                        this.ncSubscriptionGridData[i].loginId = rows[0].loginId;
                        this.ncSubscriptionModifiedRow.loginId = rows[0].loginId;
                        break;
                    }
                }
            });
        }
    }
    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd);
                    this.NCDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                elementToView[key] = lData[key];
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let params = {
            "moduleFk": this.ncType.ncTypePk,
            "moduleRev": this.ncType.typeRev,
            "moduleSn": this.ncRecord ? this.ncRecord.ncsn : "",
            "businessUnit": this.ncRecord ? this.ncRecord.businessUnit : "",
            "moduleName": "NC",
            "screenName": this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.nonconformanceservice.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.NCDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(ncLetter, ncLine) {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }

        if (this.ncRecord && this.ncRecord.ncsn) {
            let params = {
                "elementId": elementIdList,
                "ncsn": this.ncRecord.ncsn,
                "screenName": this.name,
                "ncLetter": ncLetter,
                "ncLine": ncLine,
                "businessUnit": this.ncRecord.businessUnit
            };
            return this.nonconformanceservice.getSavedCustomElementDataForNc(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb) {
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let key in this.lookUpUIElementById) {
                    if (dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId) {
                        switch (this.lookUpUIElementById[key].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementData[dataFromDb[i].elementId] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[dataFromDb[i].elementId] = this.frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData[dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn) {
        let ncParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'NC',
            "rStatus": 'A',
            "mtsn": mtsn
        };
        return this.dataService.getMemoText(ncParams).then(data => {
            if (data.data) {
                return data.data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData(ncLetter, ncLine) {
        let dataToSave = this.createCustomElemenetDataDto();
        if (this.ncRecord.ncsn) {
            let params = {
                "customElementsData": dataToSave,
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "ncsn": this.ncRecord.ncsn,
                "screenName": this.name,
                "ncLetter": ncLetter,
                "ncLine": ncLine
            };
            this.nonconformanceservice.saveCustomElementDataForNc(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningMessNc').modal('show');
                }
            });
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            //TODO: Time duration element for NC
            for (var key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (var key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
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
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }


    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementIds = {};
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                elementIds[this.lookUpUIElementById[element].elementId] = this.lookUpUIElementById[element].isRequired ? "T" : "F";
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk": this.ncType.ncTypePk,
                "moduleRev": this.ncType.typeRev,
                "moduleName": "NC",
                "loginId": this.userData.loginId,
                "elementIds": elementIds,
                "screenName": this.name,
                "businessUnit": this.userData.businessUnit
            };
            this.nonconformanceservice.updateRecordsToElementsRelation(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    saveNcType() {
        let params = this.nctypesetupdomain.getSaveNcTypeReqDto();
        return this.dataService.saveOrUpdateNcType(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessNc').modal('show');
                return false
            }
            else {
                if (data.data.ncType) {
                    this.nctypesetupdomain.saveNcTypeCallback(data.data.ncType, params.newNcType);
                    this.domain.setNcType(data.data.ncType);
                    this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
                }
                return true;
            }
        })
    }

    createCa() {
        if(this.domain.isNcUpdating){
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element('#warningMessNc').modal('show');
        }else{
            this.lettersForCreateCAListData = [];
            if (this.domain.ncData && this.domain.ncData.nclines && this.domain.ncData.nclines.length > 0) {
                this.letterDataGridConfig = this.getLetterDataGridConfig();
                for (let i = 0; i < this.domain.ncData.nclines.length; i++) {
                    if (!this.domain.ncData.nclines[i].canumber) {
                        this.lettersForCreateCAListData.push(this.domain.ncData.nclines[i]);
                    }
                }
            }
            if (this.lettersForCreateCAListData.length > 0) {
                //view Multi select letter modal
                angular.element('#ncLetterSelect').modal('show');
            }
        }

    }

    getLetterDataGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceservice.getLetterDataGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode": "multiple"
        };
        return gridConfig;
    }

    insertLetterForCA() {
        angular.element('#ncLetterSelect').modal('hide');
        let rows = this.getSelectedRow();
        if (rows) {
            this.selectedLetters = rows;
            this.initCA();
        }
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.letterDataGridContainer);
        return rows;
    }

    initCA() {
        let params = {
            businessUnit: this.userData.businessUnit,
        }
        this.nonconformanceservice.getCaTypesListForSpc(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessNc').modal('show');
            } else {
                this.caTypeListGridData = data.caTypes;
                if (this.caTypeListGridData.length > 1) {
                    angular.element('#caTypeModal').modal('show');
                } else if (this.caTypeListGridData.length == 1) {
                    this.createCaWithCaType(this.caTypeListGridData[0].type)
                } else {
                    this.warningMessage = this.vari[0].NO_TYPES_AVAILABLE;
                    angular.element('#warningMessNc').modal('show');
                }
            }
        });
    }

    selectedCaType() {
        let rows = getGridInstance(this.ncCaTypeGridContainer).getSelectedRowsData();
        if (rows.length > 0) {
            this.createCaWithCaType(rows[0]);
        }
    }

    createCaWithCaType(caType) {
        let ncData = this.domain.ncData.ncRecord;
        let params = {
            loginId: this.userData.loginId,
            isCaCreating: true,
            isCaUpdating: false,
            isCaDeleting: false,
            userAcceptedAllWarnings: true,
            businessUnit: this.userData.businessUnit,
            correct: {
                caType: caType.type,
                typeRev: caType.typeRev,
                caStatus: 'NEW',
                businessUnit: this.userData.businessUnit,
                caNcnumber: ncData.ncsn,
                caPn: ncData.ncPn ? ncData.ncPn : '',
                caPnRev: ncData.ncPnRev ?  ncData.ncPnRev: '',
                partDescription: ncData.ncPnDesc ? ncData.ncPnDesc: '',
                caSupplier: ncData.ncSupplier ? ncData.ncSupplier: '',
                siteCode: ncData.siteCode ?  ncData.siteCode : '',
                workOrder: ncData.workOrder ?  ncData.workOrder : '',
                caCommodity: ncData.ncCommodity ? ncData.ncCommodity : '',
                caContract: ncData.ncContract ? ncData.ncContract : '',
                caModelNumber: ncData.ncModelNumber ? ncData.ncModelNumber : '',
                caProject: ncData.ncProject ? ncData.ncProject : '',
                caPo: ncData.ncPo ? ncData.ncPo : '',
                caQtyNc: ncData.ncQtyNc ? ncData.ncQtyNc : 0,
                caLotQty: ncData.ncLotQty ? ncData.ncLotQty : 0,
                caQtyInsp: ncData.ncQtyInsp ? ncData.ncQtyInsp : 0,
                caLn: ncData.ncLn ? ncData.ncLn : 0, //PO Line Number
                releaseNum: ncData.releaseNum ? ncData.releaseNum : 0,
                mslLevel: ncData.mslLevel ? ncData.mslLevel : '',
                caPartCriticality: ncData.ncPartCriticality ? ncData.ncPartCriticality : '',
                caPriority: ncData.ncPriority ? ncData.ncPriority : '',
                modLinkFrom: 'NC',
                modLinkSn: ncData.ncsn ? ncData.ncsn : 0,
                caWhoResp: this.userData.loginId,
                caLocation: ncData.ncLocation ? ncData.ncLocation : '',
                caFactoryCode: ncData.ncFactoryCode ? ncData.ncFactoryCode : '',
                fracasIdentifier: ncData.fracasIdentifier ? ncData.fracasIdentifier : '',
                caProgramCode: ncData.ncProgramcode ? ncData.ncProgramcode : '',
                caSummary: ncData.ncSummary ? ncData.ncSummary : '',
                caBuyer: ncData.ncBuyer ? ncData.ncBuyer : '',
                caSupPn: ncData.ncSupPn ? ncData.ncSupPn : '',
                mfgPartNumber: ncData.mfgPartNumber ? ncData.mfgPartNumber : '',
                caDrawNum: ncData.ncDrawNum ? ncData.ncDrawNum : '',
                caDrawRev: ncData.ncDrawRev ? ncData.ncDrawRev : '',
                workCenter: ncData.workCenter ? ncData.workCenter : '',
                planner: ncData.planner ? ncData.planner : '',
                lotNumber: ncData.lotNumber ? ncData.lotNumber : '',
                productGroup: ncData.productGroup ? ncData.productGroup : '',
                productSubgroup: ncData.productSubgroup ? ncData.productSubgroup : '',
                customerNumber: ncData.customerNumber ? ncData.customerNumber : '',
                salesOrderNumber: ncData.salesOrderNumber ? ncData.salesOrderNumber : '',
                salesOrderLineNumber: ncData.salesOrderLineNumber ?  ncData.salesOrderLineNumber : '',
                workSupervisor: ncData.workSupervisor ?  ncData.workSupervisor : ''
            },
            followupText: '',
            effectivenessText: '',
            dateExtendedComments: ''
        };
        this.nonconformanceservice.saveCaIdentification(params).then(data => {
            if (data.isSuccess) {
                this.handleCreatedCaRecord(data.caRecord);
            } else {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                if (this.warningMessage) {
                    angular.element('#warningMessNc').modal('show');
                }
            }
        });
    }

    handleCreatedCaRecord(caRecord) {
        let param_A = {
            casn: caRecord.casn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            isCaViewOnly: false
        };
        this.nonconformanceservice.getCaRecord(param_A).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                $log.info('getCaRecord', data);
                this.domain.ncData.canumber = data.caResults.canumber;
                this.caLineDList = [];
                for(let j = 0; j < this.domain.ncData.nclines.length; j++){
                    for (let i = 0; i < this.selectedLetters.length; i++) {
                        if(this.domain.ncData.nclines[j].ncLetter == this.selectedLetters[i].ncLetter){
                            this.domain.ncData.nclines[j].canumber = data.caResults.canumber;
                            this.caLineDList.push(this.getCaLineItem(
                                caRecord.casn, i, this.userData.businessUnit, 
                                this.domain.ncData.nclines[i].processCode, this.domain.ncData.nclines[i].defectLocation));
                        }
                    }
                }
                let param_B = {
                    "caLineDList": this.caLineDList,
                    "casn": caRecord.casn,
                    "businessUnit": this.userData.businessUnit,
                    "loginId": this.userData.loginId
                };
                return this.nonconformanceservice.saveCaDiscrepancy(param_B)
                    .then(data1 => {
                        $log.info('Received: ', data1);
                        let message = data1.message;
                        if (message) {
                            if (message.indexOf("exception") >= 0) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element('#warningMessNc').modal('show');
                        } else {
                            let params_C = {
                                "ncLineList":   this.domain.ncData.nclines,
                                "ncsn":         this.domain.ncData.ncRecord.ncsn,
                                "businessUnit": this.userData.businessUnit,
                                "loginId":      this.userData.loginId
                            };
                            return this.nonconformanceservice.saveNcDiscrepancy( params_C )
                            .then( data2 => {
                                if (data2.message) {
                                    let warningMessage = this.vari[0][data2.message] ? this.vari[0][data2.message] : data2.message;
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.$state.go('app.correctiveaction.caidentification', { casn: caRecord.casn, caReturnState: this.$state.current.name });
                                }
                            });
                        }
                    });
            }
        });
    }

    getCaTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = self.getCaTypeListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            e.component.selectRows(e.key, false);
        };
        return gridConfig;
    }

    getCaTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption": lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption": lang.CA_TYPE_DESCRIPTION
            }
        ];
        return columns;
    }

    getCaLineItem(casn, currentNumber, businessUnit, processCode, defectLocation) {
        let caLineItem =
        {
            "casn": casn,
            "caLetter": this.getLetterFromNumber(currentNumber),
            "discrepMtsn": 0,
            "revisedBy": null,
            "revisedDate": null,
            "popupComplete": 'F',
            "attachmentGrp": 0,
            "caCategory": '',
            "businessUnit": businessUnit,
            "revision": 1,
            "isTextRevised": 'F',
            "processCode": processCode ? processCode : '',
            "caLetterOrd": 0,
            "isPopupRevised": 'F',
            "isAttachmentRevised": 'F',
            "eraImplemented": 'F',
            "eraPerformedBy": '',
            "dateEraComplete": null,
            "eraMtsn": 0,
            "eraAttachmentGrp": 0,
            "isEraTextRevised": 'F',
            "isEraAttachmentRevised": 'F',
            "containImplemented": 'F',
            "containPerformedBy": '',
            "dateContainComplete": null,
            "containMtsn": 0,
            "containAttachmentGrp": 0,
            "isContainTextRevised": 'F',
            "isContainAttachmentRevised": 'F',
            "d2ProblemDefined": 'F',
            "dateContainmentDue": null, //Not sure how to handle this here
            "isLetterDeleted": 'F',
            "defectLocation": defectLocation ? defectLocation : '',
            "riskCompleted": 'F',
            "riskCompletedBy": '',
            "dateRiskCompleted": null,
            "riskMtsn": 0,
            "riskAttachmentGrp": 0,
            "isRiskTextRevised": 'F',
            "isRiskAttachmentRevised": 'F',
            "riskAssessmentLevel": ''
        };
        return caLineItem;
    }

}

export default NonconformanceController;
