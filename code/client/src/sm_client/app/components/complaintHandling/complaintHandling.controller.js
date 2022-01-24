// LINT_TAG 3CDA1246301A8404A88EC0A1E60AC15ADDD492571B53BA6B9C37015F232789D5
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLoginIdFindForm } from '../common/loginIdFindForm/loginIdFindForm.controller';
import { runClockOn } from '../common/sfeClock/sfeClock.controller';
import { hideFirstPane, showFirstPane } from '../splitter/splitter';
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import * as dx from 'DevExpress/dist/js/dx.all';
import { openLinkedCaCreationPrompt } from './../common/linkedCaCreationPrompt/linkedCaCreationPrompt.controller';
import { openLinkedNcCreationPrompt } from './../common/linkedNcCreationPrompt/linkedNcCreationPrompt.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';

class ComplaintHandlingController extends ComponentController {
    constructor(name, dataService, complainthandlingdomain, complainthandlingservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService ) {
        super(name, dataService, $state, $q, $scope, complainthandlingdomain);
        this.domain = complainthandlingdomain;
        if (!this.domain.startMs) {
            this.domain.startMs = dataService.getStartMs();
        }
        if (!this.domain.findFormLoaded) {
            this.domain.findFormLoaded = {};
        }
        this.complainthandlingservice = complainthandlingservice;
        this.dataService = dataService;
        this.chscope = $scope;
        this.$compile = $compile;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.$state = $state;
        $log.info("ch $state: ", this.$state);
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.getPwadmin();
        this.getCaPwadmin();
        this.getNcPwadmin();
        this.messageDialogBoxService = messageDialogBoxService;
        this.notificationService = notificationService;
        this.chTypeListGridContainer = this.enums.CH_TYPE_LIST_GRID_CONTAINER;
        this.chTypeListGenericName = this.enums.CH_TYPE_LIST_GRID_GENERIC_NAME;
        this.chTypeListGridData = [];
        this.chSubscriptionGridContainer = 'chSubscriptionGridContainer';
        this.chSubscriptionGridData = [];
        this.chSubscriptionGridConfig = null;
        this.chSubscriptionModified = false;
        this.chSubscriptionModifiedRow = null;
        this.chSubscriptionSavedRow = null;
        this.keyDataGridContainer = 'keyDataGridContainer';
        this.keyDataGridConfig = null;
        this.keyDataGridData = [];
        this.keyDataCurrentData = [];
        this.keyDataOriginalData = [];
        this.keyDataModified = false;
        this.keyDataModifiedRow = null;
        this.keyDataSavedRow = null;
        this.yesAction = () => {
            angular.element('#warnignMessYesNoCh').modal('hide');
        };
        this.noAction = () => {
            angular.element('#warnignMessYesNoCh').modal('hide');
        };
        this.okAction = () => {
            angular.element('#warningMessCh').modal('hide');
        };
        this.focusId = null;
        this.subscriptionIdentifiers = [];
        this.domain.allAttachmentBarSettings = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.processParams = {};

        super.activate();

        this.domain.isShopFloorCh = ($state.current.name.includes('shopfloorexecution'));
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag = (!this.domain.isShopFloorCh);

        let currentStateName = lodash.get(this, '$state.current.name');
        if (!currentStateName.includes("chtypeuiconfig") && !this.domain.isShopFloorCh) {
            this.domain.isAuthorizedAccess = this.validateUnAuthorizedAccess("CHfrmChProcess502");
        }
        this.domain.isChUpdating = false;
        this.domain.isChCreating = false;
        this.domain.userHasEditAccess = this.getUserHasEditAccess(this);
        this.domain.userHasViewAccessForChType = this.getUserHasViewAccessForChType(this);
        this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit(this);

        let menuMap = this.userData.menuAccessMap;
        this.domain.userCanViewProduct = menuMap.CHtsProduct503 && (menuMap.CHtsProduct503.accessType == 'E' || menuMap.CHtsProduct503.accessType == 'V');
        this.domain.userCanViewComplaint = menuMap.CHtsComplaint503 && (menuMap.CHtsComplaint503.accessType == 'E' || menuMap.CHtsComplaint503.accessType == 'V');
        this.domain.userCanViewEvaluation = menuMap.CHtsEvaluation503 && (menuMap.CHtsEvaluation503.accessType == 'E' || menuMap.CHtsEvaluation503.accessType == 'V');
        this.domain.userCanViewCCA = menuMap.CHtsCause503 && (menuMap.CHtsCause503.accessType == 'E' || menuMap.CHtsCause503.accessType == 'V');
        this.domain.userCanViewApprovals = menuMap.CHtsApprovals503 && (menuMap.CHtsApprovals503.accessType == 'E' || menuMap.CHtsApprovals503.accessType == 'V');
        this.domain.userCanViewClosure = menuMap.CHtsClosure503 && (menuMap.CHtsClosure503.accessType == 'E' || menuMap.CHtsClosure503.accessType == 'V');

        this.setReassignButton();

        if (this.$state.previousState.name.includes('nonconformance') && this.domain.currentGridResults
            && this.domain.currentChRecordIndex) {
            this.setRecord(this.domain.currentGridResults[this.domain.currentChRecordIndex], this.Scope);
        }
        if (!this.$state.previousState.name.includes('app.complainthandling')) {
            this.domain.clearOnStateChange();
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        if (this.objectIsEmpty(menuMap.CHfrmChProcess502) || menuMap.CHfrmChProcess502.accessType == 'N') {
            $state.go(this.$state.previousState.name);
        }
    }

    getUserHasEditAccess(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.CHfrmChProcess502) && thisScope.userData.menuAccessMap.CHfrmChProcess502.accessType == 'E');
    }

    getChTypeAllowEdit(thisScope) {
        return (!thisScope.domain.chData || !thisScope.domain.chData.chRecord
                    || thisScope.userData.allowDenyMap.CHTypesEdit.includes(thisScope.domain.chData.chRecord.chType));
    }

    //Set the header information
    setHeaderInfo(rowData, thisScope) {
        if (rowData) {
            thisScope.revision = rowData.revision;
            thisScope.chStatus = rowData.chStatus;
            thisScope.chType = rowData.chType;
            thisScope.chTypeRev = rowData.chTypeRev;
            thisScope.whoModified = rowData.whoModified;
            thisScope.dateModified = rowData.dateModified;
            thisScope.chWhoResp = rowData.chWhoResp;
            thisScope.chSupplier = rowData.chSupplier;
            thisScope.siteCode = rowData.siteCode;
            thisScope.businessUnit = rowData.businessUnit;
            thisScope.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn(rowData.modLinkSn) : "";
            thisScope.chnumber = (rowData.chNumber ? rowData.chNumber : rowData.chnumber);
            thisScope.chsn = rowData.chsn;
            thisScope.chSubscriptionChsn = rowData.chsn;
            thisScope.keyDataChsn = rowData.chsn;
            thisScope.chDateCreat = this.dateToFrmtDate(rowData.chDateCreat);
            thisScope.dateComplaint = this.dateToFrmtDate(lodash.get(this.domain.getChData(), "chProductComplaint[0].complaint.dateOfIncident", null));
        }
    }

    emptyHeaderInfo(thisScope) {
        thisScope.revision = "";
        thisScope.chStatus = "";
        thisScope.chType = "";
        thisScope.chTypeRev = "";
        thisScope.whoModified = "";
        thisScope.dateModified = "";
        thisScope.chWhoResp = "";
        thisScope.chSupplier = "";
        thisScope.siteCode = "";
        thisScope.businessUnit = "";
        thisScope.modLinkFrom = "";
        thisScope.chnumber = "";
        thisScope.chsn = "";
        thisScope.chSubscriptionChsn = "";
        thisScope.keyDataChsn = "";
    }

    setReassignButton() {
        this.domain.setReassignEnabled(this.domain.userHasEditAccess && this.Scope.name.indexOf('chlist') == -1 && this.domain.getSelectedListRow() && this.domain.getSelectedListRow().isChViewOnly == false && !this.domain.lockedByOther && this.domain.getSelectedListRow().chStatus != 'CLS'
        && this.domain.getPwadmin() && this.domain.getPwadmin().alwReassign == "T" && this.domain.relatedChTypeAllowsEdit);
    }

    getPwadmin() {
        if (this.objectIsEmpty(this.domain.getPwadmin())) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getChPwAdmin(params)
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        this.domain.setPwadmin(data.data.chPwadmin);
                    }
                });
        }
    }

    getCaPwadmin() {
        if (this.objectIsEmpty(this.domain.caPwadmin)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getCaPwAdmin(params).then(data => {
                $log.info('get pwadmin: ', data.data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.domain.caPwadmin = data.data.caPwadmin;
                }
            });
        }
    }

    getNcPwadmin() {
        if (this.objectIsEmpty(this.domain.ncPwadmin)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getNcPwAdmin(params)
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.data.message) {
                        this.$state.go('error', { "data": data.data.message });
                    } else {
                        this.domain.ncPwadmin = data.data.ncPwAdmin;
                    }
                });
        }
    }

    getPaddedSn(chsn) {
        if (chsn != null) {
            let padding = "00000000";
            let paddedChsn = padding.substring(chsn.toString().length) + chsn;
            return paddedChsn;
        } else {
            return "";
        }
    }

    navigateToIdentification(params, reload) {
        // this.$state.go('app.complainthandling.chidentification', params);
        this.navigateToPage('chidentification', params, reload);
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getCh(row) {
        if (row) {
            if (!row.isChViewOnly) {
                row.isChViewOnly = (!this.domain.userHasEditAccess || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.chWhoResp, this.enums.MODULE_NAME.CH)) ? true : false
                                        || !this.domain.relatedChTypeAllowsEdit;
                // ((this.userData.menuAccessMap.CHfrmChProcess502 && this.userData.menuAccessMap.CHfrmChProcess502.accessType == 'V') || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.chWhoResp, this.enums.MODULE_NAME.NC))? true : false;
            }
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "chsn":           row.chsn,
                "chnumber":       row.chNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isChViewOnly":   row.isChViewOnly
            };
            return this.dataService.getChRecord(request);
        }
    }

    getCHLine(lines, currentLetter) {
        if (currentLetter != '') {
            if (lines && lines.length > 0) {
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].chLetter === currentLetter) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getCHLineIndex(lines, currentLetter) {
        if (lines && lines.length > 0) {
            for (let i = 0; i < lines.length; i++) {
                if (lines[i].chLetter === currentLetter) {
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

    getHighestCHLine(lines) {
        if (lines && lines.length > 0) {
            let largestCHLineIndex = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].chLetter) > this.getNumberFromLetter(lines[largestCHLineIndex].chLetter)) {
                    largestCHLineIndex = i;
                }
            }
            return lines[largestCHLineIndex];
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

    unlockCh(chsn, cleanup) {
        // if ( this.domain.lockedChsn != 0 ) {
        if (chsn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "chsn":         chsn,
                "moduleCode":   "CH"
            };

            this.dataService.unlockCh(params, cleanup);
            this.updateLockStatus(0, false);
        }
    }

    lockCh(chsn) {
        if (chsn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "chsn":         chsn,
            };
            let self = this;
            return this.dataService.complaintHandlingLock(params).then( result => {
                $log.info("lockCh result: ", result);
                if ( result && result.data && result.data.lockStatus ) {
                    self.domain.recordLockStatusMessage = self.generateRecordLockInfoMessage(result.data.lockStatus);
                    if ( result.data && result.data && result.data.lockStatus && result.data.lockStatus.lockedBy == self.userData.loginId) {
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
                            return self.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return self.updateRecordLockWithNewSession("CH", chsn).then(() => {
                                        self.setReassignButton();
                                        return result.data.lockStatus;
                                    });
                                } else {
                                    self.updateLockStatus(0, true);
                                    self.setReassignButton();
                                }
                                result.data.lockStatus;
                            });
                        } else {
                            self.updateLockStatus(chsn, false);
                            self.setReassignButton();
                        }
                    } else {
                        self.updateLockStatus(0, true);
                        self.setReassignButton();
                    }
                    return result.data.lockStatus;
                }

                return null;
            });
        }
    }

    checkRecordLockStatus(chsn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       chsn,
            "moduleCode":   "CH"
        };
        return this.dataService.recordLockStatus(params).then( result => {
            if (result && result.data) {
                if ( result.data.isLocked && result.data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    this.updateLockStatus(0, true);
                } else if ( result.data.isLocked && result.data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    if (result.data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("CH", chsn).then(() => {
                                    return result.data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result.data;
                        });
                    } else {
                        this.updateLockStatus(chsn, false);
                    }
                } else {
                    this.domain.recordLockStatusMessage = '';
                    this.updateLockStatus(0, false);
                }
                this.setReassignButton();
                return result.data;
            }
            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = angular.copy(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "CH", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        } else {
            this.domain.lockedByOther = false;
        }
        this.setReassignButton();
    }

    subscribeRecordLockUpdate(record) {
        if (this.notificationService) {
            if (record && record.chsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("CH" + record.chsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("CH" + record.chsn + this.userData.businessUnit, this);
        }
    }

    saveAndCleanup(request, cleanup) {
        this.chDataWasSaved();
        return this.dataService.saveAndCleanupCh(request, cleanup);
    }

    changeReportOption() {
        if (this.processParams.reportOption == 'listOfAllCh') {
            this.processParams.printAttach = false;
        }
    }

    typeGetProcessKey(type) {
        let key = this.domain.typeMap.get(type);
        if (!key) {
            key = "ALL";
        }
        return key;
    }

    checkProcessSelected() {
        let tkey = null;
        let invalid = [];
        if ( this.domain.selectedRows && this.domain.selectedRows.length ) {
            this.domain.rowCount = this.domain.selectedRows.length;
            for (let i = 0; i < this.domain.rowCount; i++) {
                let rowKey = this.typeGetProcessKey(this.domain.selectedRows[i].chType);
                if (!tkey) {
                    tkey = rowKey;
                }
                if (tkey != rowKey) {
                    invalid.push(this.domain.selectedRows[i].chType);
                }
            }
        } else {
            this.domain.rowCount = 0;
        }
        return invalid;
    }

    processReport() {
        this.processParams = {};
        if ( !this.domain.keyMap || this.domain.keyMap.size == 0 ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getChTypeReportLists(params).then( result => {
                $log.info("getChTypeReportLists result: ", result);
                let data = result.data;
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    $log.info("data: ", data);
                    let keylist = data.keylist;
                    this.domain.keyMap = new Map();
                    for (let i = 0; i < keylist.length; i++) {
                        this.domain.keyMap.set(keylist[i].left, keylist[i].right);
                    }
                    this.domain.keyMap.set("ALL", data.alllist);

                    let typelist = data.typelist;
                    this.domain.typeMap = new Map();
                    for (let i = 0; i < typelist.length; i++) {
                        this.domain.typeMap.set(typelist[i].left, typelist[i].right);
                    }

                    this.prepProcessDialog();
                }
            });
        } else {
            this.prepProcessDialog();
        }
    }

    prepProcessDialog() {
        // check selected
        let invalid = this.checkProcessSelected();
        if ( invalid.length ) {
            let message = this.vari[0].CH_TYPE_LIMITS_WHICH_CH_REPORT_TYPES;
            message = message.replace("%1%", invalid.join(", "));
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.setProcessParamsWithDefaults();
            if ( this.domain.selectedRows && this.domain.selectedRows.length ) {
                this.domain.typeReportList = this.domain.keyMap.get(this.typeGetProcessKey(this.domain.selectedRows[0].chType));
            } else {
                this.domain.typeReportList = this.domain.keyMap.get("ALL");
            }
            angular.element('#processReport').modal('show');
        }
    }

    setProcessParamsWithDefaults() {
        if (this.domain.rowCount < 1) {
            this.processParams.reportOption = "listOfAllCh";
        } else if (this.domain.rowCount == 1) {
            this.processParams.reportOption = "selectedCh";
        } else if (this.domain.rowCount > 1) {
            this.processParams.reportOption = "allSelected";
        }
        this.processParams.reportType = null;
        this.processParams.headerImage = true;
        this.processParams.printAttach = false;
        this.processParams.businessUnit = this.userData.businessUnit;
    }

    canPrintProcess() {
        let retval = false;
        if (this.processParams.reportOption) {
            if (this.processParams.reportOption == 'listOfAllCh') {
                retval = true;
            }
            if (this.processParams.reportType) {
                retval = true;
            }
        }
        return retval;
    }

    printProcessReport() {
        //validate
        let failSet = new Set();
        this.processParams.chList = [];
        switch (this.processParams.reportOption) {
            case "selectedCh":
                {
                    let rec = this.domain.selectedListRow;
                    this.processParams.chList.push(rec.chsn);
                }
                this.getProcessReport();
                break;
            case "allSelected":
                for (let i = 0; i < this.domain.selectedRows.length; i++) {
                    let rec = this.domain.selectedRows[i];
                    let idx = this.processParams.chList.findIndex( item => {
                        return item == rec.chsn;
                    });
                    if (idx < 0) {
                        this.processParams.chList.push(rec.chsn);
                    }
                }
                this.getProcessReport();
                break;
            case "allInQuery":
                for (let i = 0; i < this.domain.chResults.length; i++) {
                    let rec = this.domain.chResults[i];
                    let idx = this.processParams.chList.findIndex( item => {
                        return item == rec.chsn;
                    });
                    if (idx < 0) {
                        this.processParams.chList.push(rec.chsn);
                        let key = this.typeGetProcessKey(rec.chType);
                        let list = this.domain.keyMap.get(key);
                        if (list.indexOf(this.processParams.reportType) < 0) {
                            failSet.add(rec.chType);
                        }
                    }
                }
                if (failSet.size) {
                    let seta = Array.from(failSet);
                    let warningMessage = this.vari[0].CH_TYPE_LIMITS_WHICH_CH_REPORT_TYPES;
                    warningMessage = warningMessage.replace("%1%", seta.join(", "));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.getProcessReport();
                }
                break;
            default:
                for (let i = 0; i < this.domain.chResults.length; i++) {
                    let rec = this.domain.chResults[i];
                    this.processParams.chList.push(rec.chsn);
                }
                this.getProcessReport();
                break;
        }
        angular.element('#processReport').modal('hide');
    }

    getProcessReport() {
        this.processParams.businessUnit = this.userData.businessUnit;
        downloadFileFromServer('PUT', 'ch/getProcessReport', this.processParams);
    }

    downloadReport() {
        if (this.validateRequestData()) {
            downloadFileFromServer('POST', 'ch/getReport', this.prepParamsForReport());
        }
    }

    validateRequestData() {
        let isValid = true;
        //Todo
        if (!this.chsn || !this.userData.businessUnit) {
            $log.info("Select ComplaintHandling before continue.");
            isValid = false;
            // this.warningMessage = "Select ComplaintHandling before continuing.";
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'ch/getReport';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    prepParamsForReport() {
        let params = {};
        params.chsn = this.chsn;
        params.businessUnit = this.userData.businessUnit;
        return params;
    }

    isEditingRecord() {
        return (this.domain.currentGridResults && (this.domain.isChUpdating || this.domain.isChCreating));
    }
    allowPrev() {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentChRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentChRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    allowReverse() {
        let row = this.domain.getSelectedListRow();
        if (!row) {
            return false;
        }
        if (row.chStatus === 'NEW' || row.chStatus === 'VD') {
            return false;
        }
        if (this.domain.lockedByOther) {
            return false;
        }
        if ((this.domain.getPwadmin().alwRvrsRvsCls !== 'T' || (this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.alwRvrsFromCls !== 'T')) && row.chStatus === 'CLS') {
            return false;
        }

        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WE' &&
            !(this.checkCurrentPage('evaluation') || this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        $log.info('getChData: ',  this.domain.getChData());
        $log.info('CHTypeObject: ',  this.domain.getChData().chTypeObject);
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WCA' &&
            !(this.checkCurrentPage('causecorrectiveaction') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WA' &&
            !(this.checkCurrentPage('approvals') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca != 'T') ||
                    this.checkCurrentPage('approvals') ||
                    this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }

        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WCL' &&
            !(this.checkCurrentPage('closure') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca != 'T') ||
                (this.checkCurrentPage('approvals') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWa != 'T') ||
                this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsCls === 'T' && row.chStatus === 'CLS' &&
            !(this.checkCurrentPage('list') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe == 'F') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca == 'F') ||
                (this.checkCurrentPage('approvals') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWa == 'F') ||
                this.checkCurrentPage('actionhistory')) &&
            this.domain.getChData() && this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    allowSubscription() {
        return  this.domain.userHasEditAccess && this.chSubscriptionChsn && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwadmin().allowSubscribeAllLogin === 'T')
                    && this.domain.relatedChTypeAllowsEdit;
    }

    allowNcCreate() {
        let result = false;
        if (this.domain.ncPwadmin &&
                this.domain.ncPwadmin.allowDocumentCreation == 'T' &&
                this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.usingNcTrace == 'T' &&
                this.domain.userHasEditAccess &&
                !this.domain.lockedByOther &&
                (this.domain.chData.chRecord.chStatus == 'WE' || this.domain.chData.chRecord.chStatus == 'WCA') &&
                this.domain.chData.chProductComplaint && this.domain.chData.chProductComplaint.length > 0 &&
                (this.domain.sName == 'chcausecorrectiveaction' || this.domain.sName == 'chclosure' || this.domain.sName == 'chevaluation' || this.domain.sName == 'chproductcomplaint') &&
                this.domain.relatedChTypeAllowsEdit
                && this.userData.businessUnitObj.buIsMasterBu == 'F') {
            result = true;
        }
        return result;
    }

    allowCaCreate() {
        return (
            (this.domain.caPwadmin &&
                this.domain.caPwadmin.allowDocumentCreation == 'T' &&
                this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.usingCaTrace == 'T' &&
                this.domain.userHasEditAccess &&
                !this.domain.lockedByOther &&
                (this.domain.chData.chRecord.chStatus == 'WE' || this.domain.chData.chRecord.chStatus == 'WCA') &&
                (this.domain.sName == 'chcausecorrectiveaction' || this.domain.sName == 'chclosure' || this.domain.sName == 'chevaluation' || this.domain.sName == 'chproductcomplaint') &&
                this.domain.chData.chProductComplaint && this.domain.chData.chProductComplaint.length > 0) ? true : false &&
                this.domain.relatedChTypeAllowsEdit);
    }

    allowModifyKeyData() {
        return this.keyDataChsn && this.domain.getPwadmin().allowEditKeyData === 'T' && (this.domain.chData && this.domain.chData.seralized);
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
        //if this is not coming from shop floor, just default allowChCreation to "true"
        let allowChCreation = false;
        if (this.domain.isShopFloorCh) {
            allowChCreation = (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false);
        } else {
            allowChCreation = true;
        }
        return (this.domain.userHasEditAccess && this.domain.getPwadmin().allowDocumentCreation == 'T' && !this.isEditingRecord() && this.domain.externalCreateFlag && allowChCreation);
    }

    saveOrCancelData() {
        return this.isEditingRecord();
    }

    resetEditFlags() {
        this.domain.isChUpdating = false;
        this.domain.isChCreating = false;
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getSelectedListRow()) {
                this.domain.isChUpdating = false;
                this.domain.isChCreating = false;
                this.setRecord(this.domain.currentGridResults[this.domain.currentChRecordIndex], this.Scope);
                if (this.domain.chData && this.domain.chData.chRecord && this.domain.chData.chRecord.chsn) {
                    this.unlockCh(this.domain.chData.chRecord.chsn);
                }
            } else {
                this.domain.clear();
                this.domain.isChUpdating = false;
                this.domain.isChCreating = false;
                this.navigateToPage('chlist');
            }
        });
    }

    prevRecord() {
        this.navigateChRecord(-1);
    }

    nextRecord() {
        this.navigateChRecord(1);
    }

    firstRecord() {
        this.navigateChRecord(0);
    }

    lastRecord() {
        this.navigateChRecord(this.domain.currentGridResults.length);
    }

    navigateChRecord(indexMove) {
        if (this.domain.currentGridResults) {
            if (indexMove == 0) {
                this.selectChGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults.length - 1) {
                this.selectChGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectChGridRow(this.domain.currentChRecordIndex + indexMove);
            }
        }
    }

    selectChGridRow(index) {
        if (index > -1) {
            this.unlockCh(this.domain.selectedListRow.chsn);
            this.domain.currentChRecordIndex = index;
            this.setRecord(this.domain.currentGridResults[this.domain.currentChRecordIndex], this.Scope);
        }
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast('CH_RECORD_SAVE');
        });
    }

    process() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast('CH_RECORD_PROCESS');
        });
    }

    setRecord(record, scope, skipBroadcast) {
        if (record) {
            this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit(this);
            this.domain.setSelectedListRow(record);
            this.setReassignButton();

            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   record.businessUnit,
                "chsn":           record.chsn,
                "chnumber":       record.chNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isChViewOnly":   record.isChViewOnly
            };
            this.dataService.getChRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setChData(data.data);
                        this.setHeaderInfo(data.data.chRecord, scope);
                        this.domain.setChType(data.data.chRecord.chType);
                        this.domain.chTypeObject = data.data.chTypeObject;
                        if (!skipBroadcast) {
                            this.chscope.$broadcast('CH_RECORD_CHANGED');
                        }
                    }
                });
        }
    }

    createCh() {
        if (this.domain.isShopFloorCh) {
            this.checkClockOn();
        } else {
            this.chTypeListGridConfig = this.getChTypeListGridConfigs();
            let typeSrClass = this.domain.isShopFloorCh ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating CH.
            let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating CH from RI should assign RI, CH from IP = IP, etc. Only use CH when we're doing a failchaing (creating child CH from existing CH)

            this.complainthandlingservice.getChTypeList(modLinkFrom, typeSrClass)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        this.chTypeListGridData = data.chTypeList;
                        this.domain.isChCreating = true;
                        this.domain.isNjpCreating = true;
                        angular.element('#ChTypeSelect').modal('show');
                    }
                });
        }
    }

    targetChStatusForPage() {
        if (this.checkCurrentPage('identification')) {
            return 'NEW';
        } else if (this.checkCurrentPage('productcomplaint')) {
            return 'NEW';
        } else if (this.checkCurrentPage('evaluation')) {
            return 'WE';
        } else if (this.checkCurrentPage('causecorrectiveaction')) {
            return 'WCA';
        } else if (this.checkCurrentPage('approvals')) {
            return 'WA';
        } else if (this.checkCurrentPage('closure')) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseCh() {
        if (this.isEditingRecord()) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element('#warningMessCh').modal('show');
            return;
        }
        this.documentReversalChStatus = this.targetChStatusForPage();
        if (this.documentReversalChStatus) {
            this.documentReversalCommentModel = "";
            this.documentReversalAskComments = this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.rvrsCmntPrmpt === 'T';
            angular.element('#documentReversalMess').modal('show');
        }
    }

    warningClickOk() {
        let okAction = this.okAction;
        this.okAction = () => {
            angular.element('#warningMessCh').modal('hide');
        };
        okAction();
    }

    clickWarningYes() {
        let yesAction = this.yesAction;
        this.yesAction = () => {
            angular.element('#warningMessYesNoCh').modal('hide');
        };
        yesAction();
    }

    clickWarningNo() {
        let noAction = this.noAction;
        this.noAction = () => {
            angular.element('#warningMessYesNoCh').modal('hide');
        };
        noAction();
    }

    documentReversalClickRestore() {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk() {
        let comments = this.documentReversalCommentModel;
        if (this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.rvrsCmntPrmpt === 'T') {
            if (this.domain.getChData().chTypeObject.forceReverseComment === 'T' && comments.trim() === '') {
                this.warningMessage = this.vari[0].PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING;
                this.okAction = () => {
                    // setTimeout(() => {
                    //     $('#documentReversalComments').focus();
                    // }, 0);
                    angular.element('#warningMessCh').modal('hide');
                };
                angular.element('#warningMessCh').modal('show');
                return;
            } else {
                angular.element('#documentReversalMess').modal('hide');
            }
        } else {
            angular.element('#documentReversalMess').modal('hide');
        }
        this.doReverseCh(comments);
    }

    documentReversalClickCancel() {
    }

    doReverseCh(comments) {
        let documentReversalChStatus = this.targetChStatusForPage();
        if (documentReversalChStatus) {
            let selectedListRow = this.domain.getSelectedListRow();
            let params = {
                "chsn":         selectedListRow.chsn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newChStatus":  documentReversalChStatus,
                "comments":     comments
            };
            this.complainthandlingservice.reverseCh(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessCh').modal('show');
                } else {
                    let params1 = {
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "chsn":           this.chsn,
                        "securityGroups": this.userData.securityGroups,
                    };
                    this.dataService.getChRecord(params1).then(data1 => {
                        if (data1.data.message) {
                            this.warningMessage = this.vari[0][data1.data.message] ? this.vari[0][data1.data.message] : data1.data.message;
                            angular.element('#warningMessCh').modal('show');
                        } else {
                            this.domain.setChData(data1.data);
                            let chData = this.domain.getChData();
                            this.updateWithChRecord(chData.chRecord);
                            this.scope.$broadcast('CH_RECORD_CHANGED');
                        }
                    });
                    selectedListRow.chStatus = documentReversalChStatus;
                    this.chStatus = documentReversalChStatus;
                }
            });
        }
    }

    updateWithChRecord(chRecord) {
        if (chRecord) {
            this.setHeaderInfo(chRecord, this.chscope.$parent.vm);
            let row = {
                "chsn":          chRecord.chsn,
                "businessUnit":  chRecord.businessUnit,
                "chSupplier":    chRecord.chSupplier,
                "siteCode":      chRecord.siteCode,
                "chnumber":      chRecord.chnumber,
                "chType":        chRecord.chType,
                "chStatus":      chRecord.chStatus,
                "chPartNumber":  chRecord.chPn,
                "chDateCreated": chRecord.chDateCreat ? this.frmtDateToDate(chRecord.chDateCreat) : null,
                "chDateClosed":  chRecord.chDateCls ? this.frmtDateToDate(chRecord.chDateCls) : null,
                "chSummary":     chRecord.chSummary,
                "chPo":          chRecord.chPo,
                "chLn":          chRecord.chLn,
                "releaseNum":    chRecord.releaseNum,
                "chRev":         chRecord.chRev,
                "isChViewOnly":  false
            };
            let chList = this.domain.getChList();
            let index = chList.indexOf(this.domain.getSelectedListRow());
            if (index != -1) {
                chList[index] = row;
            }
            this.domain.setChList(chList);
            // this.domain.currentGridResults[this.domain.currentChRecordIndex] = row;
            this.domain.setSelectedListRow(row);
        }
    }

    addNewChRecord(chRecord) {
        if (chRecord) {
            this.setHeaderInfo(chRecord, this.chscope.$parent.vm);
            let row = {
                "chsn":          chRecord.chsn,
                "businessUnit":  chRecord.businessUnit,
                "chSupplier":    chRecord.chSupplier,
                "siteCode":      chRecord.siteCode,
                "chnumber":      chRecord.chnumber,
                "chType":        chRecord.chType,
                "chStatus":      chRecord.chStatus,
                "chPartNumber":  chRecord.chPn,
                "chDateCreated": chRecord.chDateCreat ? this.frmtDateToDate(chRecord.chDateCreat) : null,
                "chDateClosed":  chRecord.chDateCls ? this.frmtDateToDate(chRecord.chDateCls) : null,
                "chSummary":     chRecord.chSummary,
                "chPo":          chRecord.chPo,
                "chLn":          chRecord.chLn,
                "releaseNum":    chRecord.releaseNum,
                "chRev":         chRecord.chRev,
                "isChViewOnly":  false
            };
            let chList = this.domain.getChList();
            chList.push(row);
            this.domain.setChList(chList);
            this.domain.currentGridResults.push(row);
            // this.domain.currentGridResults.push(row);    //duplicate CH records are being added after new CH creation
            this.domain.currentChRecordIndex = this.domain.currentGridResults.length - 1;
            this.domain.setSelectedListRow(row);
        }
    }

    getChTypeListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.complainthandlingservice.getChTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var dataGrid = getGridInstance(self.chTypeListGridContainer);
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.chTypeSelectOkClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch (e.jQueryEvent.key) {
                case "Enter":
                    e.handled = true;
                    self.chTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#ChTypeSelect').modal('hide');
                    break;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.chTypeListGridContainer, self.chTypeListGenericName);
        return gridConfig;
    }

    chTypeSelectOkClick() {
        $log.info('Submit CH type');
        let dataGrid = getGridInstance(this.chTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        let pass = true;

        if (selectedRows.length > 0) {
            if (this.domain.getChData().chRecord && this.domain.getChData().chRecord.chsn) {
                this.unlockCh(this.domain.getChData().chRecord.chsn);
            }
            if (this.domain.getPwadmin().allowViewWdPriorToWcl == 'F') {
                $('#chDisposition').hide();
            }
            let chType = selectedRows[0];
            this.domain.setSelectedListRow(null);
            this.domain.clear();
            angular.element('#ChTypeSelect').modal('hide');

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorCh) {
                if (chType.forceSerialUse == 'T' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.domain.isChCreating = false;
                    this.warningMessage = this.vari[0].CH_REQUIRES_SERIAL_NUMBERS;
                    angular.element('#warningMessCh').modal('show');
                }
            }
            if (pass) {
                this.domain.setChType(chType);
                this.domain.setChTypeObject(chType);
                this.navigateToIdentification(null, true);
            }
        }
    }

    chTypeSelectCancelClick() {
        this.domain.isChCreating = false;
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = this.$state.current.name;
        if (pagePath.indexOf('app.complainthandling') != -1) {
            pagePath = 'app.complainthandling.' + pageName;
        } else {
            pagePath = 'app.shopfloorexecution.sfecomplainthandling.sfe' + pageName;
        }
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": pagePath });
        } else {
            this.$state.go(pagePath, params);
        }
    }

    isProcessEnabled() {
        if (this.domain.isChUpdating) {
            return false;
        }
        if (this.domain.lockedByOther) {
            return false;
        }
        this.chRecord = (this.domain.chData && this.domain.chData.chRecord) ? this.domain.chData.chRecord : this.chRecord;
        if (this.domain.pwAdmin && this.chRecord) {
            if (this.domain.pwAdmin.allowProcWc == "F" && (this.chRecord.chStatus == 'NEW' || this.chRecord.chStatus == 'WC')) {
                return false;
            }
            if (this.domain.pwAdmin.allowProcWe == "F" && this.chRecord.chStatus == 'WE') {
                return false;
            }
            if (this.domain.pwAdmin.allowProcWca == "F" && this.chRecord.chStatus == 'WCA') {
                return false;
            }
            if (this.domain.pwAdmin.allowProcWcl == "F" && this.chRecord.chStatus == 'WCL') {
                return false;
            }
        }
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled() {
        return this.domain.getReassignEnabled();
    }

    reassignChPrompt() {
        this.chRecord = (this.domain.chData && this.domain.chData.chRecord) ? this.domain.chData.chRecord : this.chRecord;
        this.chType = (this.domain.chData && this.domain.chData.chTypeObject) ? this.domain.chData.chTypeObject : this.chType;
        if (!this.isNullOrEmpty(this.chRecord.chsn)) {
            if (this.userData.restrictSupplier && this.defaultContacts.length == 0) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element('#warningMessCh').modal('show');
            } else {
                this.lockCh(this.chRecord.chsn).then (data =>{
                    if (this.chRecord.chsn == this.domain.lockedChsn && !this.domain.lockedByOther) {
                        this.domain.findFormLoaded.tipreassigneefindform = true;
                        setTimeout(() => {
                            angular.element('#reassignModel').modal('show');
                            openReassignModal(this.chType, this, "CH",  this.domain.getPwadmin().allowReassignEmailCc == 'T');
                        }, 0);
                    } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        }
    }

    cancelReassignModal() {
        this.unlockCh(this.chRecord.chsn, false);
    }

    reassignCh(newWhoResp, reassignComntText, ccLoginId) {
        if (!this.isNullOrEmpty(this.chRecord.chsn)) {
            let params = {
                "businessUnit":      this.userData.businessUnit,
                "supplierNumber":    this.chRecord.ChSupplier,
                "chsn":              this.chRecord.chsn,
                "reassignComntText": reassignComntText ? reassignComntText : null,
                "newChWhoResp":      newWhoResp,
                "isSupplier":        this.userData.restrictSupplier ? true : false,
                "ccLoginId":         ccLoginId
            };
            this.dataService.reassignCh(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessCh').modal('show');
                } else {
                    // this.updateChRecordFieldAfterReassign(data.data.chRecord);
                    this.domain.chData.chRecord = data.data.chRecord;
                    this.setHeaderInfo(data.data.chRecord, this);
                    this.warningMessage = this.vari[0].CH_REASSIGNED_TO + " " + data.data.chRecord.ChWhoResp;
                    this.scope.$broadcast('CH_RECORD_CHANGED');
                }
                this.unlockCh(this.chRecord.chsn, false);
            });
        } else {
            this.warningMessage = this.vari[0].SAVE_CH_FIRST;
            angular.element('#warningMessCh').modal('show');
            this.unlockCh(this.chRecord.chsn, false);
        }
    }

    chDataWasSaved() {
        this.domain.isChCreating = false;
        this.domain.isChUpdating = false;
        if (this.domain.chData && this.domain.chData.chRecord && this.domain.chData.chRecord.chsn) {
            this.unlockCh(this.domain.chData.chRecord.chsn);
        }
        if (this.domain.externalDomain) {
            this.domain.externalDomain.refreshData = true;
        }
        this.domain.serialsAddedToCh = false;
    }

    fullScreenModal() {
        if (angular.element('#pageContent').hasClass("no-margin")) {
            angular.element("#stickySidebar").show();
            angular.element("#shopFloorUiTop").show();
            angular.element('#pageContent').removeClass("no-margin");
            if (this.$state.current.name.includes("app.shopfloorexecution.sfecomplainthandling")) {
                showFirstPane("ShopFloorSplitter");
            }
        } else {
            angular.element("#stickySidebar").hide();
            angular.element("#shopFloorUiTop").hide();
            angular.element('#pageContent').addClass("no-margin");
            if (this.$state.current.name.includes("app.shopfloorexecution.sfecomplainthandling")) {
                hideFirstPane("ShopFloorSplitter");
            }
        }
    }

    chTypeSelectCreate() {
        this.chTypeListGridConfig = this.getChTypeListGridConfigs();
        let typeSrClass = this.domain.isShopFloorCh ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating CH.
        let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating CH from RI should assign RI, CH from IP = IP, etc. Only use CH when we're doing a failchaing (creating child CH from existing CH)

        this.complainthandlingservice.getChTypeList(modLinkFrom, typeSrClass)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.chTypeListGridData = data.chTypeList;
                    this.domain.isChCreating = true;
                    angular.element('#ChTypeSelect').modal('show');
                }
            });
    }

    checkClockOn() {
        runClockOn(this.userData.loginId, this.domain.externalDomain, this).then(result => {
            $log.info("checkClockOn: ", result.clockedOn);
            if (result.clockedOn) {
                this.getClockState();
            }
            this.chTypeSelectCreate();
        });
    }

    getClockState() {
        let self = this;
        this.clockStatePromise = this.dataService.getSfeClockState().then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element('#warningMessCh').modal('show');
            } else {
                self.domain.sfeClockState = data.data.clock;
                self.domain.externalDomain.sfeClockState = data.data.clock;
            }
        });
    }

    showChSubscription() {
        this.chSubscriptionModified = false;
        this.chSubscriptionModifiedRow = null;
        this.chSubscriptionSavedRow = null;
        if (this.chSubscriptionChsn) {
            let subscriptIndentifierPromise = this.getSubscriptionIdentifiers();
            if (!this.chSubsriptionGridConfig) {
                this.chSubscriptionGridConfig = this.getChSubscriptionGridConfig();
            }
            subscriptIndentifierPromise.then(() => {
                this.loadChSubscriptionList();
            });
        }
    }

    chSubscriptionClickOk() {
        if (this.canCancelChSubscription()) {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            angular.element('#chSubscriptionModal').modal('hide');
        }
    }

    chSubscriptionClickCancel() {
        angular.element('#chSubscriptionModal').modal('hide');
    }

    getFilteredChSubscriptionData() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.chSubscriptionGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getChSubscriptionGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.complainthandlingservice.getChSubscriptionGridColumns(this.vari[0], self);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
                this.domain.getPwadmin().allowSubscribeAllLogin === 'T'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.chSubscriptionModified && !this.chSubscriptionSavedRow) {
                this.chSubscriptionSavedRow = angular.copy(e.oldData);
            }
            e.newData.subscriptionIdent = e.newData.subscriptionIdent ? e.newData.subscriptionIdent.toUpperCase() : null;
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.chSubscriptionModified = true;
                this.chSubscriptionModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.chSubscriptionModified && (e.row.data.chsn != this.chSubscriptionModifiedRow.chsn ||
                    e.row.data.loginId != this.chSubscriptionModifiedRow.loginId ||
                    e.row.data.chSubscriptionRelationPk != this.chSubscriptionModifiedRow.chSubscriptionRelationPk)) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginId') {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
                        this.domain.getPwadmin().allowSubscribeAllLogin !== 'T') {
                        e.editorOptions.disabled = true;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    if (!this.isAllowedToEditSubscriptionIdent(e)) {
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
                    if (self.domain.getPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        self.domain.getPwadmin().allowSubscribeAllLogin === 'T') {
                        col.cellTemplate = (container, options) => {
                            if (options.data.loginId) {
                                container.append(`${options.data.loginId} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(self.chscope));
                        };
                        col.editCellTemplate = (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":     options.data.loginId,
                                    "inputAttr": {
                                        'style': "text-transform: lowercase"
                                    },
                                    "onValueChanged": (e) => {
                                        let loginId = e.value ? e.value.toLowerCase() : "";
                                        self.validateLoginId(loginId);
                                    },
                                    "onKeyDown": (e) => {
                                        if (e.event.keyCode == 9 || e.event.keyCode == 13) {
                                            let loginId = e.event.target.value ? e.event.target.value.toLowerCase() : "";
                                            self.validateLoginId(loginId);
                                        }
                                    }
                                });
                            if (self.gridCanEdit) {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                   style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                                template += `</i>`;
                                cellElement.append(self.$compile(template)(self.scope));
                            }
                        };
                    }
                } else if (col.dataField === 'subscriptionIdent') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.subscriptionIdentifiers
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'subscriptionIdent',
                        "displayExpr": 'subscriptionIdent'
                    };
                }
            });
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (!this.chSubscriptionModified && e.selectedRowsData.length > 0) {
                this.currentChSubIndex = this.chSubscriptionGridData.findIndex(row => row.chSubscriptionRelationPk === e.selectedRowsData[0].chSubscriptionRelationPk);
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            let idx = this.chSubscriptionGridData.findIndex(row => row.chSubscriptionRelationPk === e.data.chSubscriptionRelationPk);
            if (!this.chSubscriptionModified) {
                this.currentChSubIndex = idx;
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let idx = this.chSubscriptionGridData.findIndex(row => row.chSubscriptionRelationPk === e.data.chSubscriptionRelationPk);
            if (this.chSubscriptionModified && idx != this.currentChSubIndex) {
                e.cancel = true;
            }
        };
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            this.keepOrigSubscriptionRowBeforeModify(e.row.data);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            this.chSubscriptionModified = true;
            this.chSubscriptionModifiedRow = e.row.data;
        };
    }

    allowChSubscriptionFirst() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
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

    allowChSubscriptionPrev() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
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

    allowChSubscriptionNext() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
        let keys;
        if (dataGrid) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredChSubscriptionData().length - 1;
        } else {
            return false;
        }
    }

    allowChSubscriptionLast() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
        let keys;
        if (dataGrid) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        } if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredChSubscriptionData().length - 1;
        } else {
            return false;
        }
    }

    canCreateChSubscription() {
        if (!this.chSubscriptionModified && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                for (let row of this.chSubscriptionGridData) {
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

    canDeleteChSubscription() {
        if (!this.chSubscriptionModified && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
            if (dataGrid) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0) {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                        let index = dataGrid.getRowIndexByKey(keys[0]);
                        let row = this.getFilteredChSubscriptionData()[index];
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

    canSaveChSubscription() {
        return this.chSubscriptionModified && this.chSubscriptionModifiedRow && !this.isNullOrEmpty(this.chSubscriptionModifiedRow.loginId);
    }

    canCancelChSubscription() {
        return this.chSubscriptionModified;
    }

    firstChSubscription() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevChSubscription() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextChSubscription() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastChSubscription() {
        let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredChSubscriptionData().length - 1), false);
    }

    createChSubscription() {
        if (this.canCreateChSubscription()) {
            let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
            let chSubscription = {
                "chsn":                     this.chSubscriptionChsn,
                "subscriptionIdent":        '',
                "loginId":                  '',
                "firstName":                '',
                "lastName":                 '',
                "deptNum":                  '',
                "deptName":                 '',
                "personnelTitle":           '',
                "phone":                    '',
                "phoneExtension":           '',
                "email":                    '',
                "dateModified":             null,
                "whoModified":              '',
                "chSubscriptionRelationPk": 0,
                "businessUnit":             this.userData.businessUnit
            };
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                for (let row of this.chSubscriptionGridData) {
                    if (row.loginId === this.userData.loginId) {
                        this.warningMessage = this.vari[0].DUPLICATE_SUBSCRIBED_LOGIN_FOR_NS;
                        angular.element('#warningMessCh').modal('show');
                        return;
                    }
                }
                chSubscription.loginId = this.userData.loginId;
            }
            this.chSubscriptionGridData.push(chSubscription);
            this.chSubscriptionModified = true;
            this.chSubscriptionModifiedRow = chSubscription;
            this.chSubscriptionSavedRow = null;
            this.currentChSubIndex = this.chSubscriptionGridData.length - 1;
            dataGrid.refresh();
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredChSubscriptionData().length - 1), false);
        }
    }

    deleteChSubscription() {
        if (this.canDeleteChSubscription()) {
            let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredChSubscriptionData();
                let row = rows[rowIndex];
                let params = {
                    "chsn":         row.chsn,
                    "loginId":      row.loginId,
                    "businessUnit": row.businessUnit ? row.businessUnit : this.userData.businessUnit
                };
                this.complainthandlingservice.deleteChSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessCh').modal('show');
                        return;
                    } else {
                        for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                            if (this.chSubscriptionGridData[i].loginId == row.loginId) {
                                this.chSubscriptionGridData.splice(i, 1);
                                return;
                            }
                        }
                    }
                });
            }
        }
    }

    saveChSubscription() {
        if (this.canSaveChSubscription()) {
            if (this.chSubscriptionModifiedRow.chSubscriptionRelationPk === 0) {
                let params = {
                    "relation": {
                        "chSubscriptionRelationPk": 0,
                        "chsn":                     this.chSubscriptionModifiedRow.chsn,
                        "loginid":                  this.chSubscriptionModifiedRow.loginId,
                        "businessUnit":             this.chSubscriptionModifiedRow.businessUnit,
                        "subscriptionIdent":        this.chSubscriptionModifiedRow.subscriptionIdent
                    },
                    "businessUnit": this.userData.businessUnit
                };
                this.complainthandlingservice.saveChSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessCh').modal('show');
                    } else {
                        let chsn = this.chSubscriptionModifiedRow.chsn;
                        let loginId = this.chSubscriptionModifiedRow.loginId;
                        let businessUnit = this.chSubscriptionModifiedRow.businessUnit;
                        this.chSubscriptionModified = false;
                        this.chSubscriptionModifiedRow = null;
                        this.chSubscriptionSavedRow = null;
                        this.getChSubscription(chsn, loginId, businessUnit);
                    }
                });
            } else {
                let params = {
                    "chSubscriptionRelationPk": this.chSubscriptionModifiedRow.chSubscriptionRelationPk,
                    "chsn":                     this.chSubscriptionModifiedRow.chsn,
                    "loginId":                  this.chSubscriptionModifiedRow.loginId,
                    "subscriptionIdent":        this.chSubscriptionModifiedRow.subscriptionIdent,
                    "businessUnit":             this.userData.businessUnit
                };
                this.complainthandlingservice.updateChSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessCh').modal('show');
                    } else {
                        let chsn = this.chSubscriptionModifiedRow.chsn;
                        let loginId = this.chSubscriptionModifiedRow.loginId;
                        let businessUnit = this.chSubscriptionModifiedRow.businessUnit;
                        this.chSubscriptionModified = false;
                        this.chSubscriptionModifiedRow = null;
                        this.chSubscriptionSavedRow = null;
                        this.getChSubscription(chsn, loginId, businessUnit);
                    }
                });
            }
        } else if (this.chSubscriptionModified && !this.chSubscriptionModifiedRow.loginId) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_LOGIN_ID;
            this.okAction = () => {
                let rows = this.getFilteredChSubscriptionData();
                angular.element('#warningMessCh').modal('hide');
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].chSubscriptionRelationPk === this.chSubscriptionModifiedRow.chSubscriptionRelationPk) {
                        getGridInstance(this.chSubscriptionGridContainer).editCell(i, 'loginId');
                        break;
                    }
                }
            };
            angular.element('#warningMessCh').modal('show');
        }
    }

    cancelChSubscriptionChanges() {
        if (this.canCancelChSubscription()) {
            if (this.chSubscriptionModifiedRow.chSubscriptionRelationPk === 0) {
                this.chSubscriptionGridData.splice(this.chSubscriptionGridData.length - 1, 1);
            } else if (this.chSubscriptionSavedRow) {
                for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                    if (this.chSubscriptionGridData[i].chSubscriptionRelationPk === this.chSubscriptionSavedRow.chSubscriptionRelationPk) {
                        this.chSubscriptionGridData[i] = this.chSubscriptionSavedRow;
                    }
                }
            }
            this.chSubscriptionModified = false;
            this.chSubscriptionModifiedRow = null;
            this.chSubscriptionSavedRow = null;
        }
    }

    getChSubscription(chsn, loginId, businessUnit) {
        let params = {
            "chsn":         chsn,
            "loginId":      loginId,
            "businessUnit": businessUnit
        };
        this.complainthandlingservice.getChSubscriptionList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessCh').modal('show');
            } else {
                if (data.subscriptions.length > 0) {
                    for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                        if (this.chSubscriptionGridData[i].chsn === data.subscriptions[0].chsn &&
                            this.chSubscriptionGridData[i].loginId === data.subscriptions[0].loginId &&
                            this.chSubscriptionGridData[i].businessUnit === data.subscriptions[0].businessUnit) {
                            this.chSubscriptionGridData[i] = data.subscriptions[0];
                            break;
                        }
                    }
                }
            }
        });
    }

    showModifyKeyData() {
        if (this.keyDataChsn) {
            if (!this.keyDataGridConfig) {
                this.keyDataGridConfig = this.getKeyDataGridConfig();
            }
            this.keyDataGridData = [];
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
            let params = {
                "chsn":         this.keyDataChsn,
                "businessUnit": this.userData.businessUnit
            };
            this.complainthandlingservice.getChKeyData(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessCh').modal('show');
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
                    angular.element('#warningMessYesNoCh').modal('hide');
                    this.warningMessage = this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
                    this.okAction = () => {
                        angular.element('#warningMessCh').modal('hide');
                        this.saveKeyDataToDb();
                    };
                    angular.element('#warningMessCh').modal('show');
                };
                angular.element('#warningMessYesNoCh').modal('show');
                return;
            }
        }
        this.warningMessage = this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
        this.okAction = () => {
            angular.element('#warningMessCh').modal('hide');
            this.saveKeyDataToDb();
        };
        angular.element('#warningMessCh').modal('show');
    }

    modifyKeyDataClickCancel() {
        angular.element('#modifyKeyDataModal').modal('hide');
    }

    getFilteredKeyDataGridData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.keyDataGridData);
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
        gridConfig.columns = this.complainthandlingservice.getKeyDataGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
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
            if (this.keyDataModifiedRow.chSubscriptionRelationPk === 0) {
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
            "updates":      [],
            "businessUnit": this.userData.businessUnit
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
                            "chsn":         row2.chsn,
                            "oldSerialNum": row1.serialNum,
                            "newSerialNum": row2.serialNum,
                            "dateCode":     row2.dateCode,
                            "heatCode":     row2.heatCode,
                            "lotCode":      row2.lotCode,
                            "traceCode":    row2.traceCode
                        };
                        params.updates.push(saveRow);
                    }
                    break;
                }
            }
        }
        console.log(`STUFF: ${JSON.stringify(params)}`);
        this.complainthandlingservice.updateChKeyData(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessCh').modal('show');
            } else {
                this.scope.$broadcast('CH_MODIFY_KEY_DATA_UPDATED');
                angular.element('#modifyKeyDataModal').modal('hide');
            }
        });
    }

    drilldownAssignedTo() {
        $log.info("drilldownAssignedTo: ", this.chWhoResp);
        if (this.chWhoResp) {
            this.domain.findFormLoaded.tipinfodrilldownform = true;
            this.timeout(() => {
                this.viewInfoDrilldown(this.chWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            }, 0);
        }
    }

    drilldownRevisedBy() {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    openLoginIdFindForm(rowIndex) {
        if (!this.chSubscriptionModified || this.getFilteredChSubscriptionData()[rowIndex].chSubscriptionRelationPk == this.chSubscriptionModifiedRow.chSubscriptionRelationPk) {
            this.domain.findFormLoaded.tiploginidfindform = true;
            this.timeout(() => {
                this.loginIdRowIndex = rowIndex;
                angular.element('#loginIdQuery').modal('show');
                openLoginIdFindForm(this);
            }, 0);
        }
    }

    /**Called when user click on Add Data segment from CH Type setup */
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "CH"
        };
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.chSubscriptionGridContainer);
            dataGrid.byKey(dataGrid.getKeyByRowIndex(this.loginIdRowIndex)).then(data => {
                for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                    if (this.chSubscriptionGridData[i].chSubscriptionRelationPk === data.chSubscriptionRelationPk) {
                        this.keepOrigSubscriptionRowBeforeModify(this.chSubscriptionGridData[i]);
                        if (!this.chSubscriptionModifiedRow) {
                            this.chSubscriptionModified = true;
                            this.chSubscriptionModifiedRow = this.chSubscriptionGridData[i];
                        }
                        this.chSubscriptionModifiedRow.loginId = rows[0].loginId;
                        this.chSubscriptionGridData[i].loginId = rows[0].loginId;
                        this.chSubscriptionGridData[i].email = rows[0].email;
                        this.chSubscriptionGridData[i].phone = rows[0].phone;
                        this.chSubscriptionGridData[i].phoneExtension = rows[0].phoneExtension;
                        this.chSubscriptionGridData[i].deptNum = rows[0].deptNum;
                        this.chSubscriptionGridData[i].lastName = rows[0].lastName;
                        this.chSubscriptionGridData[i].firstName = rows[0].firstName;
                        this.chSubscriptionGridData[i].personnelTitle = rows[0].personnelTitle;
                        this.chSubscriptionGridData[i].deptName = rows[0].departmentName;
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
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.CHDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    if (this.name == "chClosure") {
                        this.chTypeDomain.recordEdited = true;
                    } else {
                        this.updateChType(this);
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView, isFieldReadOnly = false) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        isFieldReadOnly = this.isFromChUIConfig || isFieldReadOnly;
        elementToView.isReadOnly = isFieldReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        if (this.name == "chIdentification") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = angular.copy(elementToView.canFlowOver);
        }

        if (this.isFromChUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateChType(this);
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }

        if (this.name == "chIdentification") {
            elementToView.isFlowOverIconVisible = true;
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
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldReadOnly);
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings(isFieldReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isFieldReadOnly,
            "moduleType":          "CH",
            "canInsertAttachment": true,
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
        let params = {
            "moduleFk":     this.chType.chTypeKey,
            "moduleRev":    this.chType.typeRev,
            "moduleSn":     this.chRecord ? this.chRecord.chsn : "",
            "businessUnit": this.chRecord ? this.chRecord.businessUnit : "",
            "moduleName":   "CH",
            "screenName":   this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.complainthandlingservice.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    this.customDataDivArray = [];
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.CHDrawerView.push(data.elements[i]);
                            this.customDataDivArray.push(data.elements[i].id);
                        }
                    }
                }
            });
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(chLetter, chLine) {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }

        if (this.chRecord && this.chRecord.chsn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "chsn":         this.chRecord.chsn,
                "screenName":   this.name,
                "chLetter":     chLetter,
                "chLine":       chLine,
                "businessUnit": this.chRecord.businessUnit
            };
            return this.complainthandlingservice.getSavedCustomElementDataForCh(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb, moduleName, isFromOtherModule) {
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
                                    this.getMemoText(dataFromDb[i].textMtsn, isFromOtherModule ? moduleName : "CH").then(data => {
                                        let previousMemoText = this.customElementData[dataFromDb[i].elementId];
                                        this.customElementData[dataFromDb[i].elementId] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = isFromOtherModule ? angular.copy(previousMemoText) : angular.copy(this.customElementData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    if (isFromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "CH", this.userData.businessUnit).then(data => {
                                            this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = data;
                                        });
                                    } else {
                                        this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    }
                                }
                                break;
                            case 'number':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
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

    /**Save custom element data in DB*/
    saveCustomElementsData(chLetter) {
        let dataToSave = this.createCustomElemenetDataDto();
        if (this.chRecord && this.chRecord.chsn) {
            let params = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "chsn":               this.chRecord.chsn,
                "screenName":         this.name,
                "chLetter":           chLetter
            };
            this.complainthandlingservice.saveCustomElementDataForCh(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                }
            });
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            //TODO: Time duration element for CH
            for (let key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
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

    updateCustomElementValidations(self) {
        if (self.lookUpUIElementById) {
            for (var key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if ( self.name == "chIdentification") {
                        if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                            self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                            self.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.chType.chTypeKey,
                "moduleRev":         this.chType.typeRev,
                "moduleName":        "CH",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.complainthandlingservice.updateRecordsToElementsRelation(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    saveChType() {
        let params = {
            "chType":       this.chType,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.saveUpdateChType(params).then(data => {
            if (data.data.message) {
                this.displayErrorMessage(data.data.message);
                return false;
            } else {
                if (data.data.chType) {
                    this.domain.setChType(data.data.chType);
                    this.chType = this.domain.getChType();
                    this.chTypeDomain.currentSelectedRecordOriginalData = this.chType;
                    this.chTypeDomain.convertDataForUi(this.chTypeDomain.currentSelectedRecordOriginalData);
                    this.chTypeDomain.currentSelectedRecord = angular.copy(this.chTypeDomain.currentSelectedRecordOriginalData);
                    this.chTypeDomain.updateChTypeGridData();
                    this.chTypeDomain.clearFlags();
                }
                return true;
            }
        });
    }

    getChProductComplaint(index) {
        // this.resetMemoTextFlags();
        if (index > -1) {
            if (this.chData.chProductComplaint && this.chData.chProductComplaint.length > 0) {
                this.scope.currentNumber = index;
                return this.chData.chProductComplaint[index];
            }
        }
        this.scope.currentNumber = -1;
        return {};
    }

    getChEvaluation(index) {
        // this.resetMemoTextFlags();
        if (index > -1) {
            if (this.chData.chEvaluation && this.chData.chEvaluation.length > 0) {
                this.scope.currentNumber = index;
                return this.chData.chEvaluation[index];
            }
        }
        this.scope.currentNumber = -1;
        return {};
    }

    createLinkedCaCallback(caRecord, selectedLetters) {
        for (let j = 0; j < this.domain.chData.chProductComplaint.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (this.domain.chData.chProductComplaint[j].product.chLetter == selectedLetters[i].chLetter) {
                    this.domain.chData.chProductComplaint[j].product.casn = caRecord.casn;
                }
            }
        }
        let params_C = {
            "chProductComplaint": this.domain.chData.chProductComplaint,
            "chsn":               this.domain.chData.chRecord.chsn,
            "businessUnit":       this.userData.businessUnit,
            "loginId":            this.userData.loginId
        };
        return this.dataService.saveChProductComplaint(params_C)
            .then(data2 => {
                data2 = data2.data;
                if (data2.message) {
                    this.warningMessage = this.vari[0][data2.message] ? this.vari[0][data2.message] : data2.message;
                    angular.element('#warningMessCh').modal('show');
                } else {
                    this.$state.go('app.correctiveaction.caidentification', { "casn": caRecord.casn, "caReturnState": this.$state.current.name });
                }
            });
    }

    caCreateClick() {
        if (this.chRecord && this.chRecord.chsn) {
            this.lockCh(this.chRecord.chsn).then(data => {
                if (!this.domain.lockedByOther) {
                    this.scope.$broadcast('CREATE_LINKED_CA');
                }
            });
        }
    }

    createCa(currentNumber) {
        let currentChEvaluation = this.getChEvaluation(currentNumber);
        let chEvaluations = [];
        chEvaluations.push(this.getChEvaluation(currentNumber));
        let chProductComplaint = this.getChProductComplaint(currentNumber);
        let chRecord = Object.assign({}, chProductComplaint.product, chProductComplaint.complaint, this.chRecord);

        let propertyMap = {
            "caPn":                 "partNumber",
            "workOrder":            "workOrder",
            "caContract":           "contract",
            "caModelNumber":        "productModelNum",
            "caProject":            "project",
            "caLocation":           "locationCode",
            "caProgramCode":        "programCode",
            "caSupPn":              "supplierPartNumber",
            "mfgPartNumber":        "mfgPartNumber",
            "lotNumber":            "lotNumber",
            "modLinkSn":            "chsn",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "orgSalesOrderNumber",
            "salesOrderLineNumber": "orgSalesOrderLineNumber",
            "workSupervisor":       "workSupervisor",
            "caLotQty":             "chQtyCh",
            "caSummary":            "chSummary"
        };
        let params = {
            "parentRecord":      chRecord,     //Object from where you want to copy data to CA identification
            "parentLines":       chEvaluations,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":       propertyMap,      //Map which map properties of two module
            "currentModule":     'CH',           //Module in which you are currently in
            "letterFieldName":   'chLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect": false,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":       currentChEvaluation,     //allowLetterSelect is false than set the current line as default line
            "caDataField":       'casn',       //casn or canumber in defaultLine/parentLines
            "moduleFk":          this.domain.chData.chTypeObject.chTypeKey,
            "moduleRev":         this.domain.chData.chTypeObject.typeRev,
            "moduleName":        "CH",
            "moduleSn":          this.domain.chData.chRecord.chsn,
            "screenName":        "chIdentification"
        };
        this.domain.findFormLoaded.tiplinkedcacreationprompt = true;
        setTimeout(() => {
            openLinkedCaCreationPrompt(this, params);
        });
    }

    createLinkedNcCallback(ncRecord, selectedLetters) {
        if (this.chRecord.chSerials == "T") {
            // for(let j = 0; j < this.serialToCreateNc.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                // if(this.serialToCreateNc[j].chLetter == selectedLetters[i].chLetter){
                selectedLetters[i].ncsn = ncRecord.ncsn;
                // }
            }
            // }
            let params_C = {
                "chSerialEvaluationList": selectedLetters
            };
            return this.dataService.updateChSerialEvaluation(params_C)
                .then(data2 => {
                    data2 = data2.data;
                    if (data2.message) {
                        this.warningMessage = this.vari[0][data2.message] ? this.vari[0][data2.message] : data2.message;
                        angular.element('#warningMessCh').modal('show');
                    } else {
                        this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncRecord.ncsn, "stateToReturn": this.$state.current.name });
                    }
                });
        } else {
            for (let j = 0; j < this.domain.chData.chEvaluation.length; j++) {
                for (let i = 0; i < selectedLetters.length; i++) {
                    if (this.domain.chData.chEvaluation[j].chLetter == selectedLetters[i].chLetter) {
                        this.domain.chData.chEvaluation[j].ncsn = ncRecord.ncsn;
                        this.domain.chData.chEvaluation[j].ncStatus = ncRecord.ncStatus;
                    }
                }
            }
            let chEvaluationList = angular.copy(this.domain.chData.chEvaluation);
            for (let i = 0; i < chEvaluationList.length; i++) {
                if (chEvaluationList[i].dateActualReturn instanceof Date) {
                    chEvaluationList[i].dateActualReturn = this.dateToFrmtDate(chEvaluationList[i].dateActualReturn);
                }
            }
            let params_C = {
                "chEvaluation": chEvaluationList,
                "chsn":         this.domain.chData.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return this.dataService.saveChEvaluation(params_C)
                .then(data2 => {
                    data2 = data2.data;
                    if (data2.message) {
                        this.warningMessage = this.vari[0][data2.message] ? this.vari[0][data2.message] : data2.message;
                        angular.element('#warningMessCh').modal('show');
                    } else {
                        this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncRecord.ncsn, "stateToReturn": this.$state.current.name });
                    }
                });
        }
    }

    getSerialsForNc(chLetter) {
        let self = this;
        let params = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "chLetter":     chLetter
        };
        return this.dataService.getAllocatedBasedOnLetterForEvaluation(params)
            .then(data => {
                data = data.data;
                if (data.message) {
                    //
                } else {
                    if (data.chSerialEvaluationList) {
                        self.serialToCreateNc = data.chSerialEvaluationList;
                    }
                }
            });
    }

    ncCreateClick() {
        if (this.chRecord && this.chRecord.chsn) {
            this.lockCh(this.chRecord.chsn).then(data => {
                if (!this.domain.lockedByOther) {
                    this.scope.$broadcast('CREATE_LINKED_NC');
                }
            });
        }
    }

    cancelCreationUnlock(self) {
        self.unlockCh(self.domain.lockedChsn, false);
    }

    createNc(currentNumber) {
        let self = this;
        let promiseList = [];
        let currentChEvaluation = this.getChEvaluation(currentNumber);
        if (this.chRecord.chSerials == "T") {
            let promise = this.getSerialsForNc(currentChEvaluation.chLetter);
            promiseList.push(promise);
        }
        let chEvaluations = [];
        chEvaluations.push(this.getChEvaluation(currentNumber));
        let chProductComplaint = this.getChProductComplaint(currentNumber);
        let chRecord = Object.assign({}, chProductComplaint.product, chProductComplaint.complaint, this.chRecord);

        let propertyMap = {
            "ncPn":                 "partNumber",
            "workOrder":            "workOrder",
            "ncContract":           "contract",
            "ncModelNumber":        "productModelNum",
            "ncProject":            "project",
            "ncLocation":           "locationCode",
            "ncProgramCode":        "programCode",
            "ncSupPn":              "supplierPartNumber",
            "mfgPartNumber":        "mfgPartNumber",
            "lotNumber":            "lotNumber",
            "modLinkSn":            "chsn",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "orgSalesOrderNumber",
            "salesOrderLineNumber": "orgSalesOrderLineNumber",
            "workSupervisor":       "workSupervisor",
            "ncLotQty":             "chQtyCh",
            "ncQtyNc":              "chQtyCh"
        };
        // CH Sequence, Work Order Number, Part Number, Contract, Project, and Program Code
        Promise.all(promiseList).then(function () {
            let params = {
                "parentRecord":            chRecord,     //Object from where you want to copy data to NC identification
                "parentLines":             chEvaluations,       //Object(s) from where you want to copy data to NC Discrepancy
                "propertyMap":             propertyMap,      //Map which map properties of two module
                "currentModule":           'CH',           //Module in which you are currently in
                "letterFieldName":         'chLetter',    //Filled name of letter eg: ncLetter, chLetter
                "allowLetterSelect":       self.chRecord.chSerials == "T",     //If you want to create CA using multiple letter then true, else false
                "defaultLine":             currentChEvaluation,     //allowLetterSelect is false than set the current line as default line
                "serialList":              self.serialToCreateNc,
                "ncDataField":             'ncsn',       //ncsn or ncnumber in defaultLine/serialList
                "isSerialized":            self.chRecord.chSerials == "T",
                "moduleFk":                self.domain.chData.chTypeObject.chTypeKey,
                "moduleRev":               self.domain.chData.chTypeObject.typeRev,
                "moduleName":              "CH",
                "moduleSn":                self.domain.chData.chRecord.chsn,
                "screenNameforCustomData": "chIdentification"
            };
            self.domain.findFormLoaded.tiplinkednccreationprompt = true;

            setTimeout(() => {
                openLinkedNcCreationPrompt(self, params);
            }, 500);
        });
    }

    canClickDone() {
        if (this.domain.stateToReturn) {
            return true;
        } else {
            return false;
        }
    }

    onDoneClick() {
        if (this.domain.stateToReturn) {
            let params = {};
            let stateToGo = this.domain.stateToReturn;
            this.$state.go(stateToGo, params);
            this.domain.stateToReturn = null;
        }
    }

    getEditorConfigReverseComm() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.documentReversalCommentModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForAudit(memoText) {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 125;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    memoText,
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedChsn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return this.dataService.updateRecordLockWithNewSession(params).then(data => {
            if (data && data.data) {
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.recordLock) {
                    this.updateLockStatus(data.data.recordLock.lockSn, false);
                }
            }
        });
    }

    getUserHasViewAccessForChType(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.CHfrmChType506) && thisScope.userData.menuAccessMap.CHfrmChType506.accessType == 'V');
    }

    canEditThisRecord(record) {
        let setup = this.domain.getChData().chTypeObject;
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.chStatus == 'WCL' && setup.restrictCls == 'T' && currentLoginId != record.chWhoResp);
    }

    validateLoginId(loginId) {
        if (this.isNullOrEmpty(loginId)) {
            return;
        }
        this.getLoginIdList().then(() => {
            let loginIdDetail = this.loginIdList.find(item => item.loginId == loginId);
            this.keepOrigSubscriptionRowBeforeModify(this.chSubscriptionGridData[this.currentChSubIndex]);
            if (!this.chSubscriptionModifiedRow) {
                this.chSubscriptionModified = true;
                this.chSubscriptionModifiedRow = this.chSubscriptionGridData[this.currentChSubIndex];
            }
            if (!loginIdDetail) {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_LOGINID"), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.chSubscriptionModifiedRow.loginId = '';
            } else {
                this.chSubscriptionModifiedRow.loginId = loginIdDetail.loginId;
                this.chSubscriptionModifiedRow.email = loginIdDetail.email;
                this.chSubscriptionModifiedRow.phone = loginIdDetail.phone;
                this.chSubscriptionModifiedRow.phoneExtension = loginIdDetail.phoneExtension;
                this.chSubscriptionModifiedRow.deptNum = loginIdDetail.deptNum;
                this.chSubscriptionModifiedRow.lastName = loginIdDetail.lastName;
                this.chSubscriptionModifiedRow.firstName = loginIdDetail.firstName;
                this.chSubscriptionModifiedRow.personnelTitle = loginIdDetail.personnelTitle;
                this.chSubscriptionModifiedRow.deptName = loginIdDetail.departmentName;
            }
        });
    }

    getLoginIdList() {
        if (this.loginIdList && this.loginIdList.length > 0) {
            return Promise.resolve();
        }
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.complainthandlingservice.getLoginIdList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.messsage), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loginIdList = angular.copy(data.loginIdList);
            }
        });
    }

    getSubscriptionIdentifiers() {
        this.subscriptionIdentifiers = [];
        let params = {
            "subscriptionIdent": null,
            "subscriptionDesc":  null,
            "rStatus":           'A',
            "businessUnit":      this.userData.businessUnit,
            "includeChild":      false
        };
        return this.complainthandlingservice.getSubscriptionIdentifierList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessCh').modal('show');
            } else {
                this.subscriptionIdentifiers = [];
                for (let subscriptionIdentifier of data.subscriptionIdentifierList) {
                    this.subscriptionIdentifiers.push(subscriptionIdentifier);
                }
            }
        });
    }

    loadChSubscriptionList() {
        let params = {
            "chsn":         this.chSubscriptionChsn,
            "businessUnit": this.userData.businessUnit
        };
        this.complainthandlingservice.getChSubscriptionList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessCh').modal('show');
            } else {
                this.chSubscriptionGridData = data.subscriptions;
                angular.element('#chSubscriptionModal').modal('show');
            }
            getGridInstance(this.chSubscriptionGridContainer).refresh();
        });
    }

    keepOrigSubscriptionRowBeforeModify(row) {
        if (!this.chSubscriptionModified && this.isNullOrUndefined(this.chSubscriptionSavedRow)) {
            this.chSubscriptionSavedRow = angular.copy(row);
        }
    }

    disableChTypeModalOk() {
        let dataGrid = getGridInstance(this.chTypeListGridContainer);
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData(0) : null;
        return !selectedRows || selectedRows.length == 0;
    }

    startStampClickEvent(element) {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    element.dataSource[element.bindValue] = this.frmtDateToDate(result.data.currentDate, true);
                    this.scope.$broadcast('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.scope.$broadcast('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    isAllowedToEditSubscriptionIdent(e) {
        let loginId = lodash.get(e, 'row.data.loginId');
        return this.domain.getPwadmin().allowSubscribeAllLogin == 'T' ||
            (this.domain.getPwadmin().allowSubscribeOwnLogin == 'T' && loginId == this.userData.loginId);
    }
}

export default ComplaintHandlingController;
