// LINT_TAG 98F15064837AB5EA5002B85D7F12265BA6F20ACE1AEADEF11C2314648D2F6A20
'use strict';
import $log from 'hlog';
import lodash, { defer } from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring,
    gridGetSelectedRowsDataAll, getToolBarConfig, gridSaveEditData } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLoginIdFindForm } from '../common/loginIdFindForm/loginIdFindForm.controller';
import { runClockOn } from '../common/sfeClock/sfeClock.controller';
import { hideFirstPane, showFirstPane } from '../splitter/splitter';
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openLinkedCaCreationPrompt } from './../common/linkedCaCreationPrompt/linkedCaCreationPrompt.controller';
import { openStepOrderFindForm } from './../common/stepOrderFindForm/stepOrderFindForm.controller';
import { openEmailReport } from './../common/emailReport/emailReport.controller';
import * as dx from 'DevExpress/dist/js/dx.all';
import { openNcWorkflowHoldStatusPrompt } from './../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import { openSerialAssignFindForm } from '../common/serialAssignFindForm/serialAssignFindForm.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';

class NonconformanceController extends ComponentController {
    constructor(name, dataService, nonconformancedomain, nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain) {
        super(name, dataService, $state, $q, $scope, nonconformancedomain);
        this.domain = nonconformancedomain;
        if (!this.domain.startMs) {
            this.domain.startMs = this.dataService.getStartMs();
        }
        this.nonconformanceservice = nonconformanceservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.$compile = $compile;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        let validPrevUrl = [ "/sfetcmanageindenturenc",  "/sfetcmanageindentureconfig", "/nontraceableresult",
            "/traceableresult", "/dmparentdocument", "/assetrepairformview",
            "/traceableelementtransactionsformview", "/sfeipinspectresult", "/ipinspectresult" ];
        if (validPrevUrl.includes(this.$state.previousState.url)) {
            this.savePreviousState();
        }
        $log.info("$state: ", $state);
        $log.info("$stateParams: ", $stateParams);

        this.getPwadmin();
        this.messageDialogBoxService = messageDialogBoxService;
        this.notificationService = notificationService;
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
        this.forceReassignContainer = 'forceReassignContainer';
        this.keyDataGridConfig = null;
        this.keyDataGridData = [];
        this.keyDataCurrentData = [];
        this.keyDataOriginalData = [];
        this.keyDataModified = false;
        this.keyDataModifiedRow = null;
        this.keyDataSavedRow = null;
        this.letterDataGridConfig = null;
        this.domain.updateTcModalRecord = {};
        this.auditCustomElementDataObj = {};
        this.auditCustomElementDataListByAuditIndex = {};
        this.yesAction = () => {
            angular.element('#warnignMessYesNoNc').modal('hide');
        };
        this.noAction = () => {
            angular.element('#warnignMessYesNoNc').modal('hide');
        };
        this.okAction = () => {
            angular.element('#warningMessNc').modal('hide');
        };
        this.focusId = null;
        this.subscriptionIdentifiers = [];
        this.domain.allAttachmentBarSettings = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.domain.isShopFloorNc = ($state.current.name.includes('shopfloorexecution'));
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag = (!this.domain.isShopFloorNc);

        this.domain.isNcUpdating = false;
        this.domain.isNcCreating = false;
        this.ncWorkflowUpdated = false;
        this.domain.isCustomDataLoading = false;
        this.domain.userHasEditAccess = this.getUserHasEditAccess(this);
        this.domain.userHasViewAccessNcType = this.getUserHasViewAccess(this);
        this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit(this);
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        this.domain.isDoneButtonClicked = false;

        // this.setReassignButton();
        this.splitGridContainer = 'splitGridContainer';
        this.splitLetterContainer = 'splitLetterContainer';
        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('CUSTOM_DATE_TIME_MODIFIED', function () {
            self.dataModified();
        });

        $scope.$on("LOAD_DATA_SEGMENT_FOR_AUDIT_REV", function(e, param) {
            self.populateDataSegmentsForAudit(param);
        });

        // Needed for NC Report
        this.reportTypeList = [];
        this.reportTypeDisable = false;
        this.processReport = {
            'reportType': ''
        };
        this.includePopUpInfoDisable = false;
        this.printRelAttachDisable = false;
        this.useSupEmailDisable = true;
        this.processReport.letters = [];
        this.initModals();
        this.validateUnAuthorizedAccess('NCfrmNcProcess65');
        this.setUserEditAccessForSfe(this, shopfloorexecutiondomain);
    }

    getUserHasEditAccess(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.NCfrmNcProcess65) && thisScope.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'E')
            && !thisScope.isShopFloorNcViewOnly();
    }

    setUserEditAccessForSfe(thisScope, shopfloorexecutiondomain) {
        if (thisScope.domain.isShopFloorNc) {
            thisScope.domain.externalDomain = shopfloorexecutiondomain;
            if (thisScope.domain.externalDomain) {
                if (thisScope.isDisabledFromSFE()) {
                    thisScope.domain.userHasEditAccess = false;
                }
            }
        } else {
            thisScope.domain.externalDomain = null;
        }
    }

    getNcTypeAllowEdit(thisScope) {
        return (!thisScope.domain.getNcData() || !thisScope.domain.getNcData().ncRecord
                    || thisScope.userData.allowDenyMap.NCTypesEdit.includes(thisScope.domain.getNcData().ncRecord.ncType));
    }

    getUserHasViewAccess(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.NCfrmNcType372) && thisScope.userData.menuAccessMap.NCfrmNcType372.accessType == 'V');
    }

    savePreviousState() {
        this.domain.previousState = this.$state.previousState;
    }

    //Set the header information
    setHeaderInfo(rowData, thisScope) {
        if (rowData) {
            thisScope.revision = rowData.revision;
            thisScope.ncRev = rowData.ncRev;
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
        this.domain.setReassignEnabled(this.domain.userHasEditAccess &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncRecord &&
            this.domain.getNcData().ncRecord.ncStatus != 'VD' &&
            this.domain.getNcData().ncRecord.ncStatus != 'CLS') &&
            this.domain.relatedNcTypeAllowsEdit;
        // this.domain.setReassignEnabled(this.domain.userHasEditAccess &&
        //     this.Scope.name.indexOf('nclist') == -1 &&
        //     this.domain.getSelectedListRow() &&
        //     this.domain.getSelectedListRow().isNcViewOnly == false &&
        //     this.domain.getSelectedListRow().ncStatus != 'CLS');
    }

    initModals () {
        $('#ncSubscriptionModal').find('.modal-content').resizable({ "minWidth": 600, "handles": 'e' });
        $('#workflowModal').find('.modal-content').resizable({ "minWidth": 600, "handles": 'e' });
    }

    getPwadmin() {
        if (this.objectIsEmpty(this.domain.getPwadmin())) {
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
                        this.domain.setPwadmin(data.data.ncPwAdmin);
                        this.getCAPwadmin();
                    }
                });
        }
    }

    getCAPwadmin() {
        if (this.objectIsEmpty(this.domain.caPwadmin)) {
            let params = {
                "loginId":      this.userData.loginId,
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

    canSupEmail() {
        let res = false;
        if (this.processReport) {
            /* Multiple selected */
            if (this.domain.pwAdmin && this.domain.pwAdmin.allowMassEmail === 'T' &&
                    this.ncProcessReport && this.ncProcessReport.ncEnableSupEmailDest === 'T' &&
                    this.processReport && this.processReport.reportOption === "selectedNc" &&
                    this.checkMultipleRecordsWithSameSupplierSelected())  {
                res = true;
            /* Current selected */
            // } else if (this.ncProcessReport && this.ncProcessReport.ncEnableSupEmailDest === 'T' &&
            //                 this.processReport && this.processReport.reportOption === 'selectedCurNc' &&
            //                 this.domain.allSelectedListRows.length == 1) {
            //     res = true;
            } else {
                this.processReport.useEmail = false;
            }
        }
        return res;
    }

    useSupplierEmailChanged() {
        if (this.processReport && this.processReport.useEmail) {
            this.printRelAttachDisable = true;
            this.processReport.printRelatedAttachments = false;
            this.showSqlDisable = true;
            this.processReport.showSqlQueryOnReport = false;
        } else {
            this.printRelAttachDisable = false;
            this.showSqlDisable = false;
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
                    !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC)) ? true : false ||
                    !this.domain.relatedNcTypeAllowsEdit;
                // ((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC))? true : false;
            }
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           row.ncsn,
                "ncnumber":       row.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "isNcViewOnly":   row.isNcViewOnly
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
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
                "moduleCode":   "NC"
            };

            this.dataService.unlockNc(params, cleanup, hideLoadPanel);
            this.domain.lockedNcsn = 0;
        }
    }

    lockNc(ncsn) {
        if (ncsn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
            };

            return this.dataService.nonconformanceLock(params).then( result => {
                if (result.data && result.data && result.data.lockStatus) {
                    if (result.data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                                        return result.data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(ncsn, false);
                        }
                    } else {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                        this.updateLockStatus(0, true);
                    }
                    return result.data.lockStatus;
                }

                return null;
            });
        }
    }

    checkRecordLockStatus(ncsn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       ncsn,
            "moduleCode":   "NC"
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
                                return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                                    return result.data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result.data;
                        });
                    } else {
                        this.updateLockStatus(ncsn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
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
            this.updateLockStatus(0, true);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "NC", {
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
        }
    }

    saveAndCleanup(request, cleanup) {
        this.ncDataWasSaved();
        return this.dataService.saveAndCleanupNc(request, cleanup);
    }

    openReportModal() {
        this.processReport = {
            'reportOption':            'selectedCurNc',
            'includePopUpInformation': false,
            'printRelatedAttachments': false,
            'showSqlQueryOnReport':    false,
            'useEmail':                false,
            'headerImage':             true,
            'showSubassy':             true,
            'includeSerials':          true,
            'includeNonSerials':       true,
            'onlySelectedLines':       false,
            'customerReportable':      false
        };
        this.ncReportOptionChanged();
        this.processReport.letters = [];
        if (this.domain.ncData && this.domain.ncData.ncline && this.domain.ncData.ncline.length > 0) {
            this.processReport.letters = this.domain.ncData.ncline.map(item => item.ncLetter);
        }
        angular.element('#processReport').modal('show');
    }

    handlePrintLabelOption() {
        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            this.createCsv();
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            angular.element('#ncLabel').modal('show');
            if (!this.labelType) {
                this.labelType = "v1";
            }
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData() {
        if (!this.validateRequestData()) {
            this.messageDialogBoxService.show(this.vari[0].INVALID_REQUEST, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let ncDfctCSVData = this.prepParamsForCsv();
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "ncDfctCSVData": ncDfctCSVData
        };

        this.nonconformanceservice.saveLabelData(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.vari[0].NC_DFCT_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForCsv() {
        return {
            "ncnumber":       this.domain.ncData.ncRecord.ncnumber,
            "ncPn":           this.domain.ncData.ncRecord.ncPn,
            "partDesc":       this.domain.ncData.ncRecord.ncPnDesc,
            "ncPo":           this.domain.ncData.ncRecord.ncPo,
            "ncQtyNc":        this.domain.ncData.ncRecord.ncQtyNc,
            "loginid":        this.domain.ncData.ncRecord.ncWhoResp,
            "ncSummary":      this.domain.ncData.ncRecord.ncSummary,
            "ncReferenceDoc": this.domain.ncData.ncRecord.ncReferenceDoc,
        };
    }

    createCsv () {
        this.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            downloadFileFromServer('POST', 'nc/downloadCSV', { 'data': JSON.stringify(this.prepParamsForCsv()) });
        });
    }

    // constructCsvDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'nc/downloadCSV';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToCsvDownloadForm( form );

    //     document.body.appendChild( form );
    //     this.messageDialogBoxService.show(this.vari[0].CSV_CREATED, this.enums.MESSAGE_DIALOG_BOX.OK);
    //     return form;
    // }

    // addFieldsToCsvDownloadForm ( form ) {
    //     let data = JSON.stringify( this.prepParamsForCsv() );
    //     let hiddenField = document.createElement( "input" );
    //     hiddenField.setAttribute( "type", "hidden" );
    //     hiddenField.setAttribute( "name", "data" );
    //     hiddenField.setAttribute( "value", data );
    //     form.appendChild( hiddenField );
    // }

    downloadReport(reportType) {
        if (this.validateRequestData()) {
            let fields = this.prepParamsForReport();
            this.confirmDownload().then( proceed => {
                if (proceed) {
                    downloadFileFromServer('POST', 'nc/get' + reportType, fields);
                }
            });
        }
        return;
    }

    confirmDownload() {
        let defer = $.Deferred();
        let promise = defer.promise();

        let ncsnList = [];
        if (this.processReport.reportOption == "selectedNc") {
            let selectedRows = this.domain.allSelectedListRows;
            ncsnList = selectedRows.map(item => item.ncsn);
        } else if (this.processReport.reportOption == "allNcInCq") {
            ncsnList = this.domain.ncResults.map(item => item.ncsn);
        }

        if (ncsnList.length > 10) {
            this.messageDialogBoxService.show(this.vari[0].MAX_10_REPORT_ARE_ALLOWDED, this.enums.MESSAGE_DIALOG_BOX.OK);
            defer.resolve(false);
        } else if (ncsnList.length >= 2) {
            this.messageDialogBoxService.show(this.vari[0].GENERATE_REPORT_WARNING, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    defer.resolve(true);
                } else {
                    defer.resolve(false);
                }
            });
        } else {
            defer.resolve(true);
        }

        return promise;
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

    // constructDownloadForm(reportType) {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + "nc/get" + reportType;
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    emailReport() {
        this.confirmDownload().then( proceed => {
            if (proceed) {
                if (this.processReport.useEmail) {
                    this.getVendorContactAndSend();
                } else {
                    openEmailReport(this, this.prepParamsForReport(), 'NcReportRequestDTO');
                }
            }
        });
    }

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
        this.processReport.ncLabelVersion = this.labelType == "v2" ? 2 : 1;
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (this.processReport.reportOption == "selectedCurNc") {
            params.ncsnList = [];
            // if (this.domain.selectedListRow && this.domain.selectedListRow.ncsn) {
            //     params.ncsnList.push(this.domain.selectedListRow.ncsn);
            // }
            if (this.ncsn) {
                params.ncsnList.push(this.ncsn);
            }
        } else if (this.processReport.reportOption == "selectedNc") {
            let selectedRows = this.domain.allSelectedListRows;
            params.ncsnList = selectedRows.map(item => item.ncsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.ncsn = this.ncsn;
        } else {
            params.ncsnList = this.domain.ncResults.map(item => item.ncsn);
        }
        params.ncsn = this.ncsn;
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
        if (this.domain.ncData && this.domain.lockedByOther) {
            return false;
        }
        if (row.ncStatus === 'NEW' || row.ncStatus === 'VD') {
            return false;
        }
        if ((this.domain.getPwadmin().alwRvrsRvsCls !== 'T' || (this.domain.ncData && this.domain.ncData.ncTypeObject && this.domain.ncData.ncTypeObject.alwRvrsFromCls !== 'T')) && row.ncStatus === 'CLS') {
            return false;
        }
        if (this.isShopFloorNcViewOnly()) {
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
            !(this.checkCurrentPage('causecorrectiveaction') ||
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
        return !this.domain.isNCOnHold() && this.keyDataNcsn && this.domain.getPwadmin().allowEditKeyData === 'T' && this.domain.ncData && this.domain.ncData.seralized && !this.domain.lockedByOther;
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
        return (this.domain.userHasEditAccess && this.domain.getPwadmin().allowDocumentCreation == 'T' && !this.isEditingRecord()
                    && this.domain.externalCreateFlag && allowNcCreation);
    }

    saveOrCancelData() {
        return this.isEditingRecord();
    }

    resetEditFlags() {
        this.domain.isNcUpdating = false;
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getSelectedListRow()) {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.domain.dispositionManagerDispostionChanged = false;
                this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
                if (this.domain.ncData && this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncsn) {
                    this.unlockNc(this.domain.ncData.ncsn);
                }
                this.clearSelectedLetterAndLine();
                // this.ncscope.$broadcast('NC_RECORD_CHANGED');
            } else {
                this.navigateToPage('nclist');
            }
        });
        this.ncscope.$broadcast('CANCEL_DATA_ACTION_HISTORY');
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
            this.unlockNc(this.domain.ncData.ncsn);
            this.domain.currentNcRecordIndex = index;
            this.clearSelectedLetterAndLine();
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
        }
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.ncscope.$broadcast('NC_RECORD_SAVE');
        });
    }

    process() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.ncscope.$broadcast('NC_RECORD_PROCESS');
        });
    }

    childNcCreationDone() {
        this.dataService.childNcCreating = false;
        this.$state.go(this.dataService.priviousState);
    }

    setRecord(record, scope) {
        if (record) {
            this.domain.setSelectedListRow(record);
            // this.setReassignButton();
            this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit(this);

            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           record.ncsn,
                "ncnumber":       record.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   record.isNcViewOnly
            };

            this.dataService.getNcRecord(request)
                .then(data => {
                    if (!data.data.message || data.data.messageType === 'INFO') {
                        this.domain.setNcData(data.data);
                        this.dataService.setNcData(data.data);
                        this.domain.ncTypeObject = data.data.ncTypeObject;
                        this.setHeaderInfo(data.data.ncRecord, scope);
                        this.clearSelectedLetterAndLine();
                        this.ncscope.$broadcast('NC_RECORD_CHANGED');
                        this.splitByChoices();
                        this.letterLists = null;
                    }
                });
        }
    }

    priorStepOrdersIncomplete(row, gridData) {
        let response = null;
        this.failedOpCodeList = [];
        if (row && gridData && gridData.length > 1) {
            let selectedRowIndex = gridData.indexOf(row);
            for (let i = 0; i < selectedRowIndex; i++) {
                if (gridData[i].operationStatus != "C") {
                    response = gridData[i].operationCode;
                    this.failedOpCodeList.push(this.buildfailedOpCode(gridData[i]));
                }
            }
        }
        return response;
    }

    createNc() {
        if (this.domain.isShopFloorNc) {
            let priorOpCompleted = this.priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData );
            if ( this.domain.externalDomain.currentOperationInfo.operation && this.domain.externalDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null ) {
                this.warningMessage = this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE ;
                this.getOpCodeFailiedDataGridConfig("incompOpGridContainer");
                $("#incompOpGridContainer").dxDataGrid({
                    "dataSource": {
                        "store": {
                            "data": this.failedOpCodeList
                        }
                    }
                });
                angular.element( '#ncWarningMessWithGrid' ).modal( 'show' );
            } else {
                this.checkClockOn();
            }
        } else {
            this.ncTypeListGridConfig = this.getNcTypeListGridConfigs(this.ncTypeListGridContainer);
            let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
            let modLinkFrom = "NC"; //while we are not linking from NC, we need to set this query parameter to correctly filter the NC Type list

            this.nonconformanceservice.getNcTypeList(modLinkFrom, typeSrClass)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.ncTypeList) {
                            this.ncTypeListGridData = data.ncTypeList;
                            this.ncTypeListGridData = data.ncTypeList;
                            this.domain.isNcCreating = true;
                            this.domain.isNcCreateInit = true;
                            angular.element('#NcTypeSelect').modal('show');
                        } else {
                            this.messageDialogBoxService.show("ERROR_ENCOUNTERED", this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                });
        }
    }

    targetNcStatusForPage() {
        if (this.checkCurrentPage('identification')) {
            return 'NEW';
        } else if (this.checkCurrentPage('discrepancy')) {
            if (this.domain.ncType.activatePre == 'T') {
                return 'WPD';
            } else {
                return 'NEW';
            }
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

    reverseNc(confirmWorkflowUpdate) {
        if (this.isEditingRecord()) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element('#warningMessNc').modal('show');
            return;
        }

        this.documentReversalNcStatus = this.targetNcStatusForPage();

        this.isWorkflowManaged = (this.domain.ncData.serialMaster != null && this.domain.ncData.serialMaster.length > 0) &&
                    (!this.isNullOrEmpty(this.domain.ncData.holdOperationCode) || !this.isNullOrEmpty(this.domain.ncData.reworkOperationCode));

        if (this.domain.isShopFloorNc && !confirmWorkflowUpdate && this.isWorkflowManaged && this.documentReversalNcStatus == 'NEW') {
            let message = this.getVariMessage("NC_WORKFLOW_WILL_BE_CLEARED");
            message = message.replace('%1%', this.domain.ncData.ncnumber);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reverseNc(true);
                }
            });
        } else {
            if (this.documentReversalNcStatus) {
                this.documentReversalCommentModel = "";
                this.documentReversalAskComments = this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T';
                angular.element('#documentReversalMess').modal('show');
            }
        }
    }

    warningClickOk() {
        let okAction = this.okAction;
        this.okAction = () => {
            angular.element('#warningMessNc').modal('hide');
        };
        okAction();
    }

    clickWarningYes() {
        let yesAction = this.yesAction;
        this.yesAction = () => {
            angular.element('#warningMessYesNoNc').modal('hide');
        };
        yesAction();
    }

    clickWarningNo() {
        let noAction = this.noAction;
        this.noAction = () => {
            angular.element('#warningMessYesNoNc').modal('hide');
        };
        noAction();
    }

    documentReversalClickRestore() {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk() {
        let comments = this.documentReversalCommentModel;
        if (this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T') {
            if (this.domain.getNcData().ncTypeObject.forceReverseComment === 'T' && comments.trim() === '') {
                this.messageDialogBoxService.show("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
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

    doReverseNc(comments, forceReassignLogin) {
        let documentReversalNcStatus = this.targetNcStatusForPage();
        if (documentReversalNcStatus) {
            let selectedListRow = this.domain.getSelectedListRow();
            let params = {
                "ncsn":         selectedListRow.ncsn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newNcStatus":  documentReversalNcStatus,
                "comments":     comments
            };
            if (this.isWorkflowManaged && this.domain.isShopFloorNc && documentReversalNcStatus == 'NEW') {
                params = {
                    ...params,
                    "clearNcWorkflow": true,
                    "operationCode":   this.domain.sfeOperation.woOperationStepRecord.operationCode,
                    "stepOrder":       this.domain.sfeOperation.woOperationStepRecord.stepOrder,
                    "stepOrderSub":    this.domain.sfeOperation.woOperationStepRecord.stepOrderSub
                };
            }
            params.forceReassignTo = forceReassignLogin;
            this.nonconformanceservice.reverseNc(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessNc').modal('show');
                } else if (data.loginIdList != null && data.loginIdList.length > 1) {
                    this.reassignComments = comments;
                    this.forceReassignGridData = data.loginIdList;
                    this.forceReassignGridConfig = this.getForceReassignGridConfig();
                    angular.element('#forceReassignModal').modal('show');
                } else {
                    let params1 = {
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "ncsn":           this.ncsn,
                        "securityGroups": this.userData.securityGroups,
                    };
                    this.dataService.getNcRecord(params1).then(data1 => {
                        if (data1.data.message) {
                            this.warningMessage = this.vari[0][data1.data.message] ? this.vari[0][data1.data.message] : data1.data.message;
                            angular.element('#warningMessNc').modal('show');
                        } else {
                            this.clearSelectedLetterAndLine();
                            this.domain.setNcData(data1.data);
                            let ncData = this.domain.getNcData();
                            this.setHeaderInfo( this.domain.getNcData().ncRecord, this );
                            this.updateWithNcRecord(ncData.ncRecord);
                            this.domain.isNcUpdating = false;
                            this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
                            this.domain.setProcessEnabled();
                            if (this.isWorkflowManaged && this.domain.isShopFloorNc && documentReversalNcStatus == 'NEW') {
                                this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
                            }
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
            let row = ncRecord;
            row.ncDateClosed = ncRecord.ncDateCls ? this.frmtDateToDate(ncRecord.ncDateCls) : null;
            row.ncDateCreated = ncRecord.ncDateCreat ? this.frmtDateToDate(ncRecord.ncDateCreat) : null;
            row.ncNumber = ncRecord.ncnumber;
            row.ncPartNumber = ncRecord.ncPn;
            row.isNcViewOnly = false;
            let ncList = this.domain.getNcList();
            let selectedListRowItem = ncList.find(item => item.ncsn == ncRecord.ncsn
                && item.businessUnit == ncRecord.businessUnit);
            if (selectedListRowItem) {
                lodash.merge(selectedListRowItem, ncRecord);
                this.domain.setSelectedListRow(selectedListRowItem);
            }
            //1965958/ 230426-000638 - handle case where user open NC using link in email. 
            if (this.$state.previousState.name.includes("app.transfer")) {
                this.domain.setSelectedListRow(row);
            }
            if (this.domain.siState != "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate") {
                this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
            }
        }
    }

    addNewNcRecord(ncRecord) {
        if (ncRecord) {
            this.setHeaderInfo(ncRecord, this.ncscope.$parent.vm);
            let row = ncRecord;
            row.ncDateClosed = ncRecord.ncDateCls ? this.frmtDateToDate(ncRecord.ncDateCls) : null;
            row.ncDateCreated = ncRecord.ncDateCreat ? this.frmtDateToDate(ncRecord.ncDateCreat) : null;
            row.ncNumber = ncRecord.ncnumber;
            row.ncPartNumber = ncRecord.ncPn;
            row.isNcViewOnly = false;
            let ncList = this.domain.getNcList();
            ncList.push(row);
            this.domain.setNcList(ncList);
            if (this.domain.currentGridResults !== this.domain.ncResults) {
                this.domain.currentGridResults.push(row);
            }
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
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
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.NC_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   lang.TYPE_CLASSIFICATION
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
                this.unlockNc(this.domain.getNcData().ncsn);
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
                if (ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.domain.isNcCreating = false;
                    this.warningMessage = this.vari[0].NC_REQUIRES_SERIAL_NUMBERS;
                    angular.element('#warningMessNc').modal('show');
                }
            }
            if (pass) {
                this.domain.isNcCreateInit = true;
                this.domain.setNcType(ncType);
                this.domain.ncTypeObject = ncType;
                this.clearSelectedLetterAndLine();
                this.navigateToIdentification(null, true);
            }
        }
    }

    isMoveWcaToCls() {
        let ncType = this.domain.ncTypeObject;
        return ncType && ncType.moveCcaToCls == "T";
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
        //If menu item access is 'N' for goingTo state then keep the user in same screen
        if ((pageName == 'nccausecorrectiveaction' || pageName == 'sfenccausecorrectiveaction') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCauseCorrect349) || this.userData.menuAccessMap.NCtsCauseCorrect349 == 'N')) {
            this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
            return;
        }
        if ((pageName == 'ncdisposition' || pageName == 'sfencdisposition') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsDisposition349) || this.userData.menuAccessMap.NCtsDisposition349 == 'N')) {
            this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
            return;
        }
        if ((pageName == 'ncapprovals' || pageName == 'sfencapprovals') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsApprovals349) || this.userData.menuAccessMap.NCtsApprovals349 == 'N')) {
            this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
            return;
        }
        if ((pageName == 'ncclosure' || pageName == 'sfencclosure') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsClosure349) || this.userData.menuAccessMap.NCtsClosure349 == 'N')) {
            this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
            return;
        }
        //If menu item access is not 'N' then take user to next screen
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": pagePath });
        } else {
            this.$state.go(pagePath, params);
        }
    }

    isProcessEnabled() {
        if (this.domain.isNcUpdating || this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled() {
        if (this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getReassignEnabled();
    }

    isPurchasingDetailEnabled() {
        return this.domain.selectedListRow && this.domain.selectedListRow.ncStatus && this.domain.getPwadmin() && this.domain.getPwadmin().allowViewPurchDetailsBtn == 'T';
    }

    reassignNcPrompt() {
        this.ncRecord = this.domain.getNcData();
        this.ncType = this.domain.getNcType();
        if (!this.isNullOrEmpty(this.ncRecord.ncsn)) {
            this.lockNc(this.domain.ncData.ncsn).then(data => {
                if (this.domain.lockedNcsn == this.ncRecord.ncsn) {
                    this.reassignmentSupplier = this.ncRecord.ncSupplier;
                    this.reassignmentSiteCode = this.ncRecord.siteCode;
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.ncRecord.ncSupplier, this.ncRecord.siteCode, true, true, true);
                    this.domain.findFormLoaded.reassign = true;
                    setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        angular.element('#reassignModel').modal('show');
                        openReassignModal(this.ncType, this, "NC", this.domain.getPwadmin().allowReassignEmailCc == 'T', supplierRestObj);
                    }, 0);
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            this.warningMessage = this.vari[0].SAVE_NC_FIRST;
            angular.element('#warningMessNc').modal('show');
        }
    }

    reassignNc(newWhoResp, reassignComntText, ccLoginId) {
        if (this.domain.ncData && this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessNc').modal('show');
        } else if (!this.isNullOrEmpty(this.ncRecord.ncsn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   this.ncRecord.ncSupplier,
                "siteCode":                   this.ncRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };

            this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessNc').modal('show');
                } else if (!data.data.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    let params = {
                        "businessUnit":      this.userData.businessUnit,
                        "supplierNumber":    this.ncRecord.ncSupplier,
                        "ncsn":              this.ncRecord.ncsn,
                        "reassignComntText": reassignComntText ? reassignComntText : null,
                        "newNcWhoResp":      newWhoResp,
                        "isSupplier":        this.userData.restrictSupplier ? true : false,
                        "ccLoginId":         ccLoginId ? ccLoginId : ""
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
                            angular.element( '#warningMessNc' ).modal( 'show' );
                            this.ncscope.$broadcast('NC_RECORD_CHANGED');
                        }
                    });
                }
            });
        } else {
            this.warningMessage = this.vari[0].SAVE_NC_FIRST;
            angular.element('#warningMessNc').modal('show');
        }
        this.unlockNc(this.domain.ncData.ncsn, false, false);
    }

    cancelReassignModal() {
        this.unlockNc(this.domain.ncData.ncsn, false, false);
    }

    isSplitEnabled() {
        let result = false;
        let pwa = this.domain.getPwadmin();

        if ( pwa &&
                (pwa.allowSplitNcFromCreate == 'T' || pwa.allowSplitNcFromDisp == 'T') &&
                this.domain.selectedListRow && this.domain.selectedListRow.ncStatus ) {
            switch (this.domain.selectedListRow.ncStatus) {
                case 'WD':
                case 'WA':
                case 'WCA':
                    result = (pwa.allowSplitNcFromDisp == 'T' ? true : false);
                    break;
                case 'NEW':
                case 'SPR':
                case 'WPD':
                    result = (pwa.allowSplitNcFromCreate == 'T' ? true : false);
                    break;
                default:
                    result = false;
                    break;
            }
            if (result) {
                //
                let nc = this.domain.getNcData();
                if (this.domain.lockedByOther) {
                    result = false;
                } else if (nc && nc.ncsn == this.domain.selectedListRow.ncsn) {
                    //multiple work orders?
                    if (nc.workOrderList && nc.workOrderList.length > 1) {
                        result = false;
                    }
                    //multiple receivers?
                    if (result && nc.receiverList && nc.receiverList.length > 1) {
                        result = false;
                    }
                    if (result) {
                        this.splitByChoices();
                        if ( !this.canSplitBySerial && !this.canSplitByLot && !this.canSplitByLetter) {
                            result = false;
                        }
                    }
                    //Mod linked NC
                    //if (result && !this.canSplitByLetter && nc.modLinkSn) {
                    //    result = false;
                    //}
                } else {
                    result = false;
                }
            }
        }
        return result;
    }

    splitByChoices() {
        // what should be enabled?
        this.canSplitBySerial = false;
        this.canSplitByLot = false;
        this.canSplitByLetter = false;
        let nc = this.domain.getNcData();
        if (nc && nc.nclines && (nc.nclines.length > 1 || (nc.nclinesD && nc.nclinesD.length > 1))
            && (!nc.serialMaster || nc.serialMaster.length <= 1) && (!nc.nclinesCls || nc.nclinesCls.length == 0)) {
            this.canSplitByLetter = true;
        }
        if (nc && nc.serialMaster && nc.serialMaster.length > 1) {
            if (nc.serialMaster[0].serialNumber) {
                this.canSplitBySerial = true;
            } else {
                this.canSplitByLot = true;
            }
        }
    }

    splitNcPrompt() {
        this.lockNc(this.domain.ncData.ncsn).then( data => {
            if (this.domain.lockedNcsn == this.domain.ncData.ncsn) {
                // starting values
                this.splitBySerial = false;
                this.splitByLot = false;
                this.splitByLetter = false;
                angular.element("#splitTypeChoice").modal('show');
            }
        });
    }

    ncSplitTypeCancel() {
        this.unlockNc(this.domain.ncData.ncsn, false);
    }

    splitChange(type) {
        switch (type) {
            case "serial":
                if (this.splitBySerial) {
                    this.splitByLot = false;
                    this.splitByLetter = false;
                }
                break;
            case "lot":
                if (this.splitByLot) {
                    this.splitBySerial = false;
                    this.splitByLetter = false;
                }
                break;
            case "letter":
                if (this.splitByLetter) {
                    this.splitBySerial = false;
                    this.splitByLot = false;
                }
                break;
            default:
                break;
        }
    }

    ncSplitTypeClickOK() {
        angular.element("#splitTypeChoice").modal('hide');
        //
        if (this.splitBySerial) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_SERIAL_TO_SPLIT;
            this.splitGridData = angular.copy(this.domain.getNcData().serialMaster);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig();
            } else {
                let datagrid = getGridInstance(this.splitGridContainer);
                datagrid.clearSelection();
            }
            angular.element("#splitTraceChoose").modal('show');
        } else if (this.splitByLot) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_TRACEABLE_TO_SPLIT;
            this.splitGridData = angular.copy(this.domain.getNcData().serialMaster);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig();
            } else {
                let datagrid = getGridInstance(this.splitGridContainer);
                datagrid.clearSelection();
            }
            angular.element("#splitTraceChoose").modal('show');
        } else if (this.splitByLetter) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_LETTERS_TO_SPLIT;
            // this.splitLetterData = this.domain.getNcData().nclines;
            this.splitLetterData = this.prepareSplitLetterList();
            if (!this.splitLetterConfig) {
                this.splitLetterConfig = this.getLetterSplitGridConfig();
            } else {
                let datagrid = getGridInstance(this.splitLetterContainer);
                datagrid.clearSelection();
            }
            this.letterValues = [];
            for (let i = 0; i < this.splitLetterData.length; i++) {
                let line = this.splitLetterData[i];
                this.letterValues.push(line.ncLetter);
            }
            this.disabledValues = this.letterValues.slice(0, this.letterValues.length - 1);
            angular.element("#splitLetterChoose").modal('show');
        }
    }

    updateDisabled(letter, selecting) {
        let idx = this.letterValues.indexOf(letter);
        if (idx > 1) {
            if (selecting) {
                idx--;
            }
            if (idx < 1) {
                idx = 1;
            }
            if (idx > this.letterValues.length - 1) {
                idx = this.letterValues.length - 1;
            }
            this.disabledValues = this.letterValues.slice(0, idx);
        }
    }

    ncTraceSplitClickOK() {
        let grid = getGridInstance(this.splitGridContainer);
        let selected = grid.getSelectedRowsData();
        // validate
        if (this.splitGridData.length == this.splitSelectCount) {
            let message = this.vari[0].AT_LEAST_ONE_UNSELECTED;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.ncData.ncsn, false);
            return;
        }

        let message = this.emptyLetterCheck(selected);
        if (message) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.ncData.ncsn, false);
            return;
        }

        // validations passed, moving on
        angular.element("#splitTraceChoose").modal('hide');
        //
        this.splitToSingle = 'F';
        if (selected.length > 1) {
            let message;
            if (this.splitBySerial) {
                message = this.vari[0].SERIAL_TO_SINGLE_QUESTION;
            } else {
                message = this.vari[0].TRACEABLE_TO_SINGLE_QUESTION;
            }
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.splitToSingle = 'T';
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.splitToSingle = 'F';
                } else {
                    // they cancelled, so do nothing.
                    this.unlockNc(this.ncRecord.ncsn, false);
                    return;
                }
                if (this.splitBySerial) {
                    this.ncSplitBySerial(selected);
                } else {
                    this.ncSplitByLot(selected);
                }
            });
        } else {
            if (this.splitBySerial) {
                this.ncSplitBySerial(selected);
            } else {
                this.ncSplitByLot(selected);
            }
        }
    }

    ncSplitBySerial(selected) {
        $log.info("ncSplitBySerial ", this.splitToSingle);
        $log.info("selected: ", selected);
        this.ncTraceableSplit(selected);
    }

    ncSplitByLot(selected) {
        $log.info("ncSplitByLot ", this.splitToSingle);
        $log.info("selected: ", selected);
        this.ncTraceableSplit(selected);
    }

    ncTraceableSplit(selected) {
        let params = {};
        params.ncsn = this.domain.selectedListRow.ncsn;
        params.businessUnit = this.userData.businessUnit;
        params.splitToSingle = this.splitToSingle;
        params.splitList = selected;
        if (this.domain.selectedListRow.ncStatus === 'WD') {
            params.splitFromDisposition = true;
        } else {
            params.splitFromDisposition = false;
        }
        let self = this;
        this.splitNcTraceable(params).then(data => {
            $log.info("splitNcTraceable result: ", data);
            if (data.message) {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.setNcData(data.nonconformanceDTO);
                self.setHeaderInfo(data.nonconformanceDTO.ncRecord, this.ncscope);
                self.clearSelectedLetterAndLine();
                self.ncscope.$broadcast('NC_RECORD_CHANGED');
                self.splitByChoices();
                self.letterLists = null;
            }
            this.unlockNc(this.domain.ncData.ncsn, false);
        });
    }

    ncLetterSplitClickOK() {
        let grid = getGridInstance(this.splitLetterContainer);
        let selected = grid.getSelectedRowsData();
        $log.info("ncLetterSplitClickOK: ", selected);

        this.validateSplitByLetter(selected).then(newNcQty => {
            angular.element("#splitLetterChoose").modal('hide');
            // show NEW message
            let warningMessage = this.getVariMessage("SPLIT_NC_REVERSED_TO_NEW");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                let params = {};
                params.ncsn = this.domain.selectedListRow.ncsn;
                params.businessUnit = this.userData.businessUnit;
                if (this.domain.getNcData().nclinesD && this.domain.getNcData().nclinesD.length > 0) {
                    params.splitFromDisposition = true;
                } else {
                    params.splitFromDisposition = false;
                }
                params.splitList = selected;
                params.newNcQuantity = newNcQty;
                let self = this;
                this.splitNcLetter(params).then(data => {
                    $log.info("splitNcLetter result: ", data);
                    if (data.message) {
                        self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.setNcData(data.nonconformanceDTO);
                        self.setHeaderInfo(data.nonconformanceDTO.ncRecord, self.Scope);
                        self.clearSelectedLetterAndLine();
                        self.ncscope.$broadcast('NC_RECORD_CHANGED');
                        self.navigateToIdentification(null, true);
                        self.splitByChoices();
                        self.letterLists = null;
                    }
                    this.unlockNc(this.domain.ncData.ncsn, false);
                });
            });
        });
    }

    ncDataWasSaved() {
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
        this.domain.isNcUpdating = false;
        this.domain.ncTypeModified = false;
        if (this.domain.ncData && this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncsn) {
            this.unlockNc(this.domain.ncData.ncRecord.ncsn);
        }
        if ( this.siState != 'app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate' ) { //Do not refresh data if coming from T/I
            if (this.domain.externalDomain) {
                this.domain.externalDomain.refreshData = true;
            }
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

    typeSelectOkDisabled(containerName) {
        let retval = false;
        if (!this.ncTypeListGridData || this.ncTypeListGridData.length < 1) {
            retval = true;
        } else {
            let dataGrid = getGridInstance(containerName);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length < 1) {
                retval = true;
            }
        }
        return retval;
    }

    ncTypeSelectCreate() {
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs(this.ncTypeListGridContainer);
        let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
        let modLinkFrom = "NC"; //while we are not linking from NC, we need to set this query parameter to correctly filter the NC Type list

        this.nonconformanceservice.getNcTypeList(modLinkFrom, typeSrClass)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    if (this.domain.isShopFloorNc) {
                        this.ncTypeListGridData = this.ncTypeListGridData.filter(function(obj) {
                            if (obj.appliesToShopFloor == 'T') {
                                return obj;
                            }
                        });
                    }
                    this.domain.isNcCreating = true;
                    angular.element('#NcTypeSelect').modal('show');
                }
            });
    }

    checkClockOn() {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T") {
            runClockOn(this.userData.loginId, this.domain.externalDomain, this).then(result => {
                $log.info("checkClockOn: ", result.clockedOn);
                if (result.lessSerialValidationFailed) {
                    return;
                }
                if (result.clockedOn) {
                    this.getClockState();
                }
                this.ncTypeSelectCreate();
            });
        } else {
            this.ncTypeSelectCreate();
        }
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
                this.subscriptionIdentifiers = [];
                let params = {
                    "subscriptionIdent": null,
                    "subscriptionDesc":  null,
                    "rStatus":           'A',
                    "businessUnit":      this.userData.businessUnit,
                    "includeChild":      false
                };
                this.nonconformanceservice.getSubscriptionIdentifierList(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessNc').modal('show');
                        this.ncSubscriptionGridConfig = this.getNcSubscriptionGridConfig();
                    } else {
                        this.subscriptionIdentifiers = [];
                        for (let subscriptionIdentifier of data.subscriptionIdentifierList) {
                            this.subscriptionIdentifiers.push(subscriptionIdentifier);
                        }
                        this.ncSubscriptionGridConfig = this.getNcSubscriptionGridConfig();
                    }
                });
            } else {
                this.ncSubscriptionGridConfig = this.getNcSubscriptionGridConfig();
            }
            this.ncSubscriptionModified = false;
            this.ncSubscriptionModifiedRow = null;
            this.ncSubscriptionSavedRow = null;
            let params = {
                "ncsn":         this.ncSubscriptionNcsn,
                "businessUnit": this.userData.businessUnit
            };
            this.nonconformanceservice.getNcSubscriptionList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    this.ncSubscriptionGridData = data.subscriptions;
                    angular.element('#ncSubscriptionModal').modal('show');
                }
                this.timeout(() => {
                    getGridInstance(this.ncSubscriptionGridContainer).refresh();
                }, 100);
            });
        }
    }

    ncSubscriptionClickOk() {
        if (this.canSaveNcSubscription()) {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            angular.element('#ncSubscriptionModal').modal('hide');
        }
    }

    ncSubscriptionClickCancel() {
        angular.element('#ncSubscriptionModal').modal('hide');
    }

    getFilteredNcSubscriptionData() {
        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query =  DevExpress.data.query(this.ncSubscriptionGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getNcSubscriptionGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceservice.getNcSubscriptionGridColumns(this.vari[0]);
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
        // gridConfig.onRowUpdating = (e) => {
        //     // if (!this.ncSubscriptionModified && !this.ncSubscriptionSavedRow) {
        //     //     this.ncSubscriptionSavedRow = angular.copy(e.oldData);
        //     // }
        //     e.newData.subscriptionIdent = e.newData.subscriptionIdent ? e.newData.subscriptionIdent.toUpperCase() : null;
        //     e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
        //     console.log(angular.copy(e.newData));
        // };
        gridConfig.onRowInserting = (e) => {
            if (e.newData.loginId) {
                e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            // e.component.byKey(e.key).then(data => {
            this.ncSubscriptionModified = true;
            this.ncSubscriptionModifiedRow = e.data;
            // });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.ncSubscriptionModified && (e.row.data.ncsn != this.ncSubscriptionModifiedRow.ncsn ||
                    e.row.data.loginId != this.ncSubscriptionModifiedRow.loginId ||
                    e.row.data.ncSubscriptionRelationPk != this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk)) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginId') {
                    // e.editorElement.addClass("lowercase");
                    if ((this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' &&
                        'T' != this.domain.getPwadmin().allowSubscribeAllLogin) || !this.domain.userHasEditAccess) {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    if ((this.domain.getPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        this.domain.getPwadmin().allowSubscribeAllLogin !== 'T')  || !this.domain.userHasEditAccess) {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorElement.addClass('uppercase');
                        e.editorOptions.maxLength = 30;
                        e.editorOptions.disabled = false;
                        // this.columnValueChanged(e, 'subscriptionIdent');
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
                    if (//this.domain.getPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        this.domain.getPwadmin().allowSubscribeAllLogin === 'T' && this.domain.userHasEditAccess) {
                        col.cellTemplate = (container, options) => {
                            if (options.data.loginId) {
                                container.append(`${options.data.loginId} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.ncscope));
                        };
                        col.editCellTemplate = (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":     options.data.loginId,
                                    "maxLength": 8,
                                    "inputAttr": {
                                        'style': "text-transform: lowercase"
                                    },
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value ? e.value.toLowerCase() : '');
                                        console.log(e.value);
                                    }
                                });
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(this.$compile(template)(this.ncscope));
                        };
                    }
                } else if (col.dataField === 'subscriptionIdent') {
                    col.lookup = {
                        "dataSource": options => {
                            let dataSourceConfiguration = {
                                "store": this.subscriptionIdentifiers
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'subscriptionIdent',
                        "displayExpr": 'subscriptionIdent'
                    };
                }
            });
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.ncSubscriptionModified && this.ncSubscriptionModifiedRow && e.data && e.data.ncSubscriptionRelationPk != this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk) {
                e.cancel = true;
            } else {
                // this.timeout(()=>{
                if (!this.ncSubscriptionModified && !this.ncSubscriptionSavedRow) {
                    this.ncSubscriptionSavedRow = angular.copy(e.data);
                    this.ncSubscriptionModifiedRow = e.data;
                }
                // }, 10);
            }
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if ( !this.ncSubscriptionModified ) {
                e.component.selectRows(e.data);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (this.ncSubscriptionModified ) {
                let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data && this.ncSubscriptionModifiedRow && data.ncSubscriptionRelationPk != this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk) {
                    e.component.selectRows(this.ncSubscriptionModifiedRow);
                }
            }
        };
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            this.ncSubscriptionModified = true;
        };
    }

    canViewDiscrepancy() {
        if (this.domain.selectedListRow ) {
            let stat = this.domain.selectedListRow.ncStatus;
            switch ( stat ) {
                case "NEW":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreNew349) || this.userData.menuAccessMap.NCtsCreatePreNew349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "SPR":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreSupRvw349) || this.userData.menuAccessMap.NCtsCreatePreSupRvw349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "WPD":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePrePredis349) || this.userData.menuAccessMap.NCtsCreatePrePredis349.accessType == 'N') {
                        return false;
                    }
                    break;
                default:
                    break;
            }
        }
        return true;
    }

    allowNcSubscriptionFirst() {
        if (this.ncSubscriptionModified) {
            return false;
        }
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
        if (this.ncSubscriptionModified) {
            return false;
        }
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
        if (this.ncSubscriptionModified) {
            return false;
        }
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
        if (this.ncSubscriptionModified) {
            return false;
        }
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
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' && 'T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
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
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T'
                    && 'T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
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
        return this.ncSubscriptionModified && this.ncSubscriptionModifiedRow.loginId;
    }

    canCancelNcSubscription() {
        return this.ncSubscriptionModified;
    }

    canClickDone() {
        return Boolean(this.domain.stateToReturn);
    }

    processNcToNxtState() {
        let request = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           this.domain.getNcData().ncRecord.modLinkSn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceservice.getNcRecord(request)
            .then(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    this.domain.setNcType(this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType());
                    this.domain.ncTypeObject = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.setHeaderInfo( this.domain.getNcData().ncRecord, this );
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    let params = { 'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    //let stateToGo = 'app.nonconformance.ncidentification';
                    let stateToGo = this.domain.stateToReturn;
                    this.$state.go(stateToGo, params, { "reload": stateToGo });
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                }
            });
    }

    onDoneClick() {
        this.domain.isDoneButtonClicked = true;
        if (this.domain.externalDomain) {
            this.domain.externalDomain.preventOpStepSelectionChangeDueToLinkedNCInProgress = false;
        }
        let ncRec = this.domain.getNcData();
        if (this.domain.previousState) {
            let params = {};
            if (ncRec) {
                params = { "ncsn": ncRec.ncsn, "ncNumber": ncRec.ncnumber, "ncStatus": ncRec.ncStatus };
                if (ncRec.modLinkFrom == "RI" && ncRec.modLinkSn) {
                    params.risn = ncRec.modLinkSn;
                }
            }
            let stateToGo = this.domain.previousState.name;
            this.$state.go(stateToGo, params);
            this.domain.previousState = null;
        } else if (this.domain.stateToReturn) {
            let stateToGo = this.domain.stateToReturn;
            if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.modLinkFrom && this.domain.getNcData().ncRecord.modLinkFrom != "NC") {
                let params = { "ncsn": ncRec.ncsn,  "ncNumber": ncRec.ncnumber, "ncStatus": ncRec.ncStatus };
                this.$state.go(stateToGo, params);
                this.domain.siState = null;
            } else {
                this.$state.go(stateToGo);
            }
            this.domain.stateToReturn = null;
            this.domain.previousState = null;
        } else {
            if (this.domain.getNcData().ncRecord.modLinkFrom == "NC") {
                if (this.isEditingRecord()) {
                    let message = this.vari[0]["UNSAVED_QUERIES"];
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.domain.childNcNotSaved = true;
                            this.processNcToNxtState();
                        }
                    });
                } else {
                    this.processNcToNxtState();
                }
            } else if (this.domain.getNcData().ncRecord.modLinkFrom == "CH") {
                let params = { 'chsn': this.domain.getNcData().ncRecord.modLinkSn };
                let stateToGo = 'app.complainthandling.chidentification';
                this.$state.go(stateToGo, params);
            } else if (this.domain.parentncsn != null) {
                this.navigateToParentNc(this.domain.parentncsn);
            }
        }
    }

    navigateToParentNc(ncsn) {
        let request = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           ncsn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceservice.getNcRecord(request)
            .then(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    this.domain.setNcType(this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType());
                    this.domain.ncTypeObject = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.setHeaderInfo( this.domain.getNcData().ncRecord, this );
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    let params = { 'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    //let stateToGo = 'app.nonconformance.ncidentification';
                    // let stateToGo = 'app.nonconformance.ncdisposition';
                    let stateToGo = this.domain.stateToReturn;
                    this.$state.go(stateToGo, params, { "reload": stateToGo });
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                }
            });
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
        this.timeout(() => {
            this.saveNcSubscription().then(canContinueInsert => {
                if (canContinueInsert) {
                    if (this.canCreateNcSubscription()) {
                        let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
                        let ncSubscription = {
                            "ncsn":                     this.ncSubscriptionNcsn,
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
                            "ncSubscriptionRelationPk": 0,
                            "businessUnit":             this.userData.businessUnit
                        };
                        if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T'
                            && 'T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
                            /*for (let row of this.ncSubscriptionGridData) {
                                if (row.loginId === this.userData.loginId) {
                                    this.warningMessage = this.vari[0].DUPLICATE_SUBSCRIBED_LOGIN_FOR_NS;
                                    angular.element('#warningMessNc').modal('show');
                                    return;
                                }
                            }*/
                            if ('T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
                                ncSubscription.loginId = this.userData.loginId;
                            }
                        }
                        this.ncSubscriptionGridData.push(ncSubscription);
                        this.ncSubscriptionModified = true;
                        this.ncSubscriptionModifiedRow = ncSubscription;
                        this.ncSubscriptionSavedRow = null;
                        dataGrid.refresh();
                        dataGrid.selectRows(ncSubscription, false);
                    }
                }
            });
        }, 100);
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
                    "ncsn":         row.ncsn,
                    "loginId":      row.loginId,
                    "businessUnit": row.businessUnit ? row.businessUnit : this.userData.businessUnit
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
            gridSaveEditData(this.ncSubscriptionGridContainer).then(() => {
                if (this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk === 0) {
                    let params = {
                        "relation": {
                            "ncSubscriptionRelationPk": 0,
                            "ncsn":                     this.ncSubscriptionModifiedRow.ncsn,
                            "loginid":                  this.ncSubscriptionModifiedRow.loginId,
                            "businessUnit":             this.ncSubscriptionModifiedRow.businessUnit,
                            "subscriptionIdent":        this.ncSubscriptionModifiedRow.subscriptionIdent
                        },
                        "businessUnit": this.userData.businessUnit
                    };
                    return this.nonconformanceservice.saveNcSubscriptionRelation(params).then(data => {
                        if (data.message) {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            angular.element('#warningMessNc').modal('show');
                            return false;
                        } else {
                            let ncsn = this.ncSubscriptionModifiedRow.ncsn;
                            let loginId = this.ncSubscriptionModifiedRow.loginId;
                            let businessUnit = this.ncSubscriptionModifiedRow.businessUnit;
                            this.ncSubscriptionModified = false;
                            this.ncSubscriptionModifiedRow = null;
                            this.ncSubscriptionSavedRow = null;
                            return this.getNcSubscription(ncsn, loginId, businessUnit);
                        }
                    });
                } else {
                    let params = {
                        "ncSubscriptionRelationPk": this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk,
                        "loginId":                  this.ncSubscriptionModifiedRow.loginId,
                        "subscriptionIdent":        this.ncSubscriptionModifiedRow.subscriptionIdent,
                        "businessUnit":             this.userData.businessUnit
                    };
                    return this.nonconformanceservice.updateNcSubscriptionRelation(params).then(data => {
                        if (data.message) {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            angular.element('#warningMessNc').modal('show');
                            return false;
                        } else {
                            let ncsn = this.ncSubscriptionModifiedRow.ncsn;
                            let loginId = this.ncSubscriptionModifiedRow.loginId;
                            let businessUnit = this.ncSubscriptionModifiedRow.businessUnit;
                            this.ncSubscriptionModified = false;
                            this.ncSubscriptionModifiedRow = null;
                            this.ncSubscriptionSavedRow = null;
                            return this.getNcSubscription(ncsn, loginId, businessUnit);
                        }
                    });
                }
            });
        } else if (this.ncSubscriptionModified && !this.ncSubscriptionModifiedRow.loginId) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_LOGIN_ID;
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
            return Promise.resolve(false);
        } else {
            return Promise.resolve(true);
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
            "ncsn":         ncsn,
            "loginId":      loginId,
            "businessUnit": businessUnit
        };
        return this.nonconformanceservice.getNcSubscriptionList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessNc').modal('show');
                return false;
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
                return true;
            }
        });
    }

    showModifyKeyData() {
        if (this.keyDataNcsn) {
            this.lockNc(this.domain.ncData.ncsn).then( data => {
                if (this.domain.lockedNcsn == this.domain.ncData.ncsn) {
                    if (!this.keyDataGridConfig) {
                        this.keyDataGridConfig = this.getKeyDataGridConfig();
                    }
                    this.keyDataGridData = [];
                    this.keyDataModified = false;
                    this.keyDataModifiedRow = null;
                    this.keyDataSavedRow = null;
                    let params = {
                        "ncsn":         this.keyDataNcsn,
                        "businessUnit": this.userData.businessUnit
                    };
                    this.nonconformanceservice.getNcKeyData(params).then(data => {
                        if (data.message) {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            angular.element('#warningMessNc').modal('show');
                            this.unlockNc(this.domain.ncData.ncsn, false);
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
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    modifyKeyDataClickOk() {
        this.saveKeyData();
        for (let row of this.keyDataCurrentData) {
            if (row.fromHost) {
                this.messageDialogBoxService.show("FROM_HOST_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.saveKeyDataToDb();
                        });
                    }
                });
                return; // exit after 1st row.fromHost
            }
        }
        // no row.fromHost
        this.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
            this.saveKeyDataToDb();
        });
    }

    modifyKeyDataClickCancel() {
        angular.element('#modifyKeyDataModal').modal('hide');
        this.unlockNc(this.domain.ncData.ncsn, false);
    }

    getFilteredKeyDataGridData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query =  DevExpress.data.query(this.ncSubscriptionGridData);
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
                    e.editorElement.addClass( "uppercase" );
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
                            "ncsn":         row2.ncsn,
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
        this.nonconformanceservice.updateNcKeyData(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncscope.$broadcast('NC_MODIFY_KEY_DATA_UPDATED');
                angular.element('#modifyKeyDataModal').modal('hide');
            }
            this.unlockNc(this.domain.ncData.ncsn, false);
        });
    }

    drilldownAssignedTo() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    openLoginIdFindForm(rowIndex) {
        if (!this.ncSubscriptionModified || this.getFilteredNcSubscriptionData()[rowIndex].ncSubscriptionRelationPk == this.ncSubscriptionModifiedRow.ncSubscriptionRelationPk) {
            this.domain.findFormLoaded.loginId = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.loginIdRowIndex = rowIndex;
                angular.element('#loginIdQuery').modal('show');
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.ncData.ncSupplier, this.domain.ncData.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                openLoginIdFindForm(this, false, supplierRestObj);
            }, 0);
        }
    }

    /**Called when user click on Add Data segment from NC Type setup */
    addDataSegment() {
        this.domain.findFormLoaded.dataSegment = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {
                "appliesTo": "NC"
            };
            openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        }, 0);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.ncSubscriptionGridContainer);
            dataGrid.byKey(dataGrid.getKeyByRowIndex(this.loginIdRowIndex)).then(data => {
                for (let i = 0; i < this.ncSubscriptionGridData.length; i++) {
                    if (this.ncSubscriptionGridData[i].ncSubscriptionRelationPk === data.ncSubscriptionRelationPk) {
                        if (!this.ncSubscriptionModified) {
                            this.ncSubscriptionModified = true;
                            this.ncSubscriptionModifiedRow = this.ncSubscriptionGridData[i];
                        }
                        this.ncSubscriptionGridData[i].loginId = rows[0].loginId;
                        this.ncSubscriptionModifiedRow.loginId = rows[0].loginId;
                        this.ncSubscriptionGridData[i].email = rows[0].email;
                        this.ncSubscriptionGridData[i].phone = rows[0].phone;
                        this.ncSubscriptionGridData[i].phoneExtension = rows[0].phoneExtension;
                        this.ncSubscriptionGridData[i].deptNum = rows[0].deptNum;
                        this.ncSubscriptionGridData[i].lastName = rows[0].lastName;
                        this.ncSubscriptionGridData[i].firstName = rows[0].firstName;
                        this.ncSubscriptionGridData[i].personnelTitle = rows[0].personnelTitle;
                        this.ncSubscriptionGridData[i].deptName = rows[0].departmentName;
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
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.NCDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.nctypesetupdomain.saveDataDisable = false;
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView, isFieldsReadOnly, isForAuditTrail) {
        elementToView.id = elementToView.elementId;
        elementToView.carryForwardData = (elementToView.carryForwardData == "T") ? true : false;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;

        if (this.name == "ncIdentification") {
            elementToView.isLocked = elementToView.isLocked === "T" ? true : false;
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value for isLocked and canFlowOver
            elementToView.orignalIsLocked = angular.copy(elementToView.isLocked);
            elementToView.orignalCanFlowOver = angular.copy(elementToView.canFlowOver);
        }

        if (this.isFromNcUIConfig) {
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateNcType(this);
            };
        }
        elementToView.isRequiredIconVisible = true;
        if (this.name == "ncIdentification") {
            elementToView.isFlowOverIconVisible = true;
            elementToView.isLockIconVisible = true;
            if (elementToView.elementType === 'receiverInterface') {
                elementToView.isFlowOverIconVisible = false;
                elementToView.isRequiredIconVisible = false;
                elementToView.canFlowOver = false;
                elementToView.isRequired = false;
                elementToView.maxlength = 50;
            }
        }
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isFieldsReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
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
        elementToView.dataSourceName = (isForAuditTrail == true) ? 'auditCustomElementDataObj' : 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            if (isForAuditTrail == true) {
                this.auditCustomElementDataObj[elementToView.bindValue] = elementToView.defaultSelectedOption;
            } else {
                this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
            }
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldsReadOnly);
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings(isFieldsReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isFieldsReadOnly,
            "moduleType":          "NC",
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
    loadCustomElements(isFieldsReadOnly) {
        let params = {
            "moduleFk":     this.ncType.ncTypePk,
            "moduleRev":    this.ncType.typeRev,
            "moduleSn":     this.ncRecord ? this.ncRecord.ncsn : "",
            "businessUnit": this.ncRecord ? this.ncRecord.businessUnit : "",
            "moduleName":   "NC",
            "screenName":   this.name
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
                    this.customDataDivArray = [];
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], isFieldsReadOnly);
                            if (data.elements[i].carryForwardData) {
                                this.popupView = this.popupView ? this.popupView : [];
                                this.popupView.push(data.elements[i]);
                            } else {
                                this.NCDrawerView.push(data.elements[i]);
                            }
                            this.customDataDivArray.push(data.elements[i].id);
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
        //No need to call if there are no custom elements in screen
        if (this.ncRecord && this.ncRecord.ncsn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "ncsn":         this.ncRecord.ncsn,
                "screenName":   this.name,
                "ncLetter":     ncLetter,
                "ncLine":       ncLine,
                "businessUnit": this.ncRecord.businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            this.domain.isCustomDataLoading = true;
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
                this.domain.isCustomDataLoading = false;
            });
        } else {
            if (this.ncRecord && elementIdList.length > 0) {
                //if we have an NC record and an elementIdList without an ncsn, we are creating a record
                //Call clearCustomDataElementValues to populate the custom data elements with their default values.
                this.clearCustomDataElementValues(elementIdList);
            }
        }
    }
    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList) {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key in this.lookUpUIElementById) {
                if (elementIdList[i] == this.lookUpUIElementById[key].elementId) {
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                        case 'receiverInterface':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (this.lookUpUIElementById[key].attachmentSettings) {
                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = '';
                            }
                            break;
                        case 'number':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            this.customElementData[elementIdList[i]] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev2'] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }
    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb, validationOnly, moduleName, isfromOtherModule) {
        let customElementData = validationOnly ? {} : this.customElementData;
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let key in this.lookUpUIElementById) {
                    if (dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId) {
                        switch (this.lookUpUIElementById[key].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                            case 'receiverInterface':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        this.customElementMemoUpdating = true;
                                        if (isfromOtherModule) {
                                            this.getMemoTextByMtsnFromOtheModule(dataFromDb[i].textMtsn, moduleName).then(data => {
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[dataFromDb[i].elementId]);
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                                this.customElementMemoUpdating = false;
                                            });
                                        } else {
                                            this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[dataFromDb[i].elementId]);
                                                this.customElementMemoUpdating = false;
                                            });
                                        }
                                        this.lookUpUIElementById[key].textMtsn = dataFromDb[i].textMtsn;
                                    }
                                } else {
                                    customElementData[dataFromDb[i].elementId] = "";
                                    this.lookUpUIElementById[key].memoTextOriginal = "";
                                }
                                if (dataFromDb[i].attachmentGrp && this.lookUpUIElementById[key].attachmentSettings) {
                                    if ( !validationOnly ) {
                                        if (isfromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "NC", this.userData.businessUnit).then(data => {
                                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        }
                                    }
                                }
                                break;
                            case 'number':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                customElementData[dataFromDb[i].elementId] = this.frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate(dataFromDb[i].startTime, true);
                                customElementData[dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
        return customElementData;
    }

    loadCustomElementsDataForValidation ( ncLines ) {
        var deferred = this.$q.defer();
        var promiseList = [];
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }
        this.customElementDataByLetter = {};
        for ( let i = 0; i < ncLines.length;i++ ) {
            let promise = this.loadCustomElementDataForLine( i, elementIdList, ncLines, ncLines[i].ncLetter, ncLines[i].lineNumber );
            promiseList.push( promise );
        }

        Promise.all( promiseList ).then( function () {
            deferred.resolve( [] );
        } );
        return deferred.promise;
    }

    loadCustomElementDataForLine ( lineIndex, elementIdList, ncLines, ncLetter, ncLine ) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && ncLines.length > lineIndex && elementIdList.length > 0 ) {
            let promise1 = this.getCustomElementsDataByLetterForValidation( elementIdList, ncLetter, ncLine );
            Promise.all( [ promise1 ] ).then( function () {
                deferred.resolve( [] );
            } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    /**Get custom element data from DB */
    getCustomElementsDataByLetterForValidation(elementIdList, ncLetter, ncLine) {
        //No need to call if there are no custom elements in screen
        if (this.ncRecord && this.ncRecord.ncsn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "ncsn":         this.ncRecord.ncsn,
                "screenName":   this.name,
                "ncLetter":     ncLetter,
                "ncLine":       ncLine,
                "businessUnit": this.ncRecord.businessUnit
            };
            return this.nonconformanceservice.getSavedCustomElementDataForNc(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    if (data.customElementsData) {
                        let customElementData = this.assignCustomDataToElement(data.customElementsData, true);
                        let key = ncLetter + (ncLine ? ncLine : '');
                        this.customElementDataByLetter[key] = angular.copy(customElementData);    //Key will be (ncLetter + ncLine) in Disposition and Closure screen
                    }
                }
            });
        }
    }

    isCustomElementValid(element) {
        $log.info("isElementValid --> " + element);
        let key = this.ncLineItem.ncLetter + (this.ncLineItem.lineNumber ? this.ncLineItem.lineNumber : '');
        let customElementData = this.customElementDataByLetter[key];
        if (element.isRequired && element.isCustomElement && customElementData && ((element.elementType == 'checkbox' && customElementData[element.bindValue] == 'F') || this.isNullOrEmpty(customElementData[element.bindValue]))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                }
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn) {
        let ncParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'NC',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText(ncParams).then(data => {
            if (data.data) {
                return data.data;
            }
        });
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule(mtsn, moduleName) {
        let ncParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText(ncParams).then(data => {
            if (data.data) {
                return data.data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData(ncLetter, ncLine, updatingParentNc, docRevision) {
        let dataToSave = this.createCustomElemenetDataDto();
        for (let i = 0; i < dataToSave.length; ++i) {
            dataToSave[i].docRevision = docRevision;
        }
        let ncsn = updatingParentNc ? this.domain.ncRecordSaved.ncsn : this.ncRecord.ncsn;
        return this.$q((resolve, reject) => {
            if (ncsn && this.domain.isCustomDataLoading != true) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "ncsn":               ncsn,
                    "screenName":         this.name,
                    "ncLetter":           ncLetter,
                    "ncLine":             ncLine
                };
                this.nonconformanceservice.saveCustomElementDataForNc(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessNc').modal('show');
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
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
            // eslint-disable-next-line no-redeclare
            for (var key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.carryForwardData =  ((this.lookUpUIElementById &&
                        this.lookUpUIElementById[key]) ? this.lookUpUIElementById[key].carryForwardData : null);

                    if (!data.carryForwardData || data.carryForwardData == "F") {
                        data.carryForwardData = false;
                    } else if (data.carryForwardData == "T") {
                        data.carryForwardData = true;
                    }
                    //(elementToView.carryForwardData == "T") ? true : false;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                        case 'receiverInterface':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if ((data.memoText != this.lookUpUIElementById[key].memoTextOriginal && !this.customElementMemoUpdating && (!this.lookUpUIElementById[key].textMtsn || 'memoTextOriginal' in this.lookUpUIElementById[key])) || this.saveCustomDataFromOtherModule) {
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

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.isLocked = this.lookUpUIElementById[element].isLocked ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.ncType.ncTypePk,
                "moduleRev":         this.ncType.typeRev,
                "moduleName":        "NC",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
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
                return false;
            } else {
                if (data.data.ncType) {
                    this.nctypesetupdomain.saveNcTypeCallback(data.data.ncType, params.newNcType);
                    this.domain.setNcType(data.data.ncType);
                    this.domain.ncTypeObject = data.data.ncType;
                    this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
                }
                return true;
            }
        });
    }

    createLinkedCaCallback(caRecord, selectedLetters) {
        for (let j = 0; j < this.domain.ncData.nclines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (this.domain.ncData.nclines[j].ncLetter == selectedLetters[i].ncLetter) {
                    this.domain.ncData.nclines[j].canumber = caRecord.canumber;
                }
            }
        }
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
                    this.$state.go('app.correctiveaction.caidentification', { "casn": caRecord.casn, "caReturnState": this.$state.current.name });
                }
            });
    }

    createCa() {
        let propertyMap = {
            "caPn":                 "ncPn",
            "caPnRev":              "ncPnRev",
            "partDescription":      "ncPnDesc",
            "caSupplier":           "ncSupplier",
            "siteCode":             "siteCode",
            "workOrder":            "workOrder",
            "caCommodity":          "ncCommodity",
            "caContract":           "ncContract",
            "caModelNumber":        "ncModelNumber",
            "caProject":            "ncProject",
            "caPo":                 "ncPo",
            "caQtyNc":              "ncQtyNc",
            "caLotQty":             "ncLotQty",
            "caQtyInsp":            "ncQtyInsp",
            "caLn":                 "ncLn",
            "releaseNum":           "releaseNum",
            "mslLevel":             "mslLevel",
            "caPartCriticality":    "ncPartCriticality",
            "caPriority":           "ncPriority",
            "modLinkSn":            "ncsn",
            "caLocation":           "ncLocation",
            "caFactoryCode":        "ncFactoryCode",
            "fracasIdentifier":     "fracasIdentifier",
            "caProgramCode":        "ncProgramcode",
            "caSummary":            "ncSummary",
            "caBuyer":              "ncBuyer",
            "caSupPn":              "ncSupPn",
            "mfgPartNumber":        "mfgPartNumber",
            "caDrawNum":            "ncDrawNum",
            "caDrawRev":            "ncDrawRev",
            "workCenter":           "workCenter",
            "planner":              "planner",
            "lotNumber":            "lotNumber",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "salesOrderNumber",
            "salesOrderLineNumber": "salesOrderLineNumber",
            "workSupervisor":       "workSupervisor"
        };
        let params = {
            "parentRecord":      this.domain.ncData.ncRecord,     //Object from where you want to copy data to CA identification
            "parentLines":       this.domain.ncData.nclines,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":       propertyMap,      //Map which map properties of two module
            "currentModule":     'NC',           //Module in which you are currently in
            "letterFieldName":   'ncLetter',    //Filed name of letter eg: ncLetter, chLetter
            "allowLetterSelect": true,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":       null,     //allowLetterSelect is false than set the current line as default line
            "caDataField":       'canumber',       //casn or canumber in defaultLine/parentLines
            "moduleFk":          this.domain.ncType.ncTypePk,
            "moduleRev":         this.domain.ncType.typeRev,
            "moduleName":        "NC",
            "moduleSn":          this.domain.ncData.ncRecord.ncsn,
            "screenName":        "ncIdentification"
        };

        if (this.domain.ncData.nclines.length == 1) {
            params.allowLetterSelect = false;
            params.defaultLine = this.domain.ncData.nclines[0];
        }
        this.lockNc(this.domain.ncData.ncRecord.ncsn).then( data => {
            if (this.domain.lockedNcsn == this.domain.ncData.ncRecord.ncsn && !this.domain.lockedByOther) {
                this.domain.findFormLoaded.linkedCaCreation = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    openLinkedCaCreationPrompt( this, params);
                }, 0);
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelCreationUnlock(self) {
        self.unlockNc(this.domain.lockedNcsn);
    }

    allowCopyToClipboard() {
        if (this.domain.ncData && this.domain.ncData.ncsn && !this.domain.isNcCreating) {
            return true;
        } else {
            return false;
        }
    }

    copyToClipboard() {
        let link = window.location.href;
        let split = link.split("/", 3);
        //let clipboardLink = split[0] + "//" + split[2];
        let clipboardLink = "%http%//%url%/TipQAWeb/views/home.html?state=app.nonconformance.ncidentification&ncsn=%ncsn%&businessUnit=%bu%";
        clipboardLink = clipboardLink.replace("%http%", split[0]);
        clipboardLink = clipboardLink.replace("%url%", split[2]);
        clipboardLink = clipboardLink.replace("%ncsn%", this.domain.ncData.ncsn);
        clipboardLink = clipboardLink.replace("%bu%", this.domain.ncData.businessUnit);
        var textArea = document.createElement("textarea");
        document.body.appendChild(textArea);
        textArea.value = clipboardLink;
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
    }

    updateCustomElementValidations(self) {
        let tmpNCDrawerView = self.originalNCDrawerView;
        if (tmpNCDrawerView) {
            let ncDrawerViewDiff = tmpNCDrawerView.filter(x => !self.NCDrawerView.includes(x));
            ncDrawerViewDiff.forEach(diffRecord => {
                if (diffRecord.elementType == "dropdown" && diffRecord.isCustomElement) {
                    self.isCustomElementUpdated = true;
                }
            });
        }
        self.originalNCDrawerView = [];
        self.NCDrawerView.forEach(drawerRecord => {
            self.originalNCDrawerView.push(drawerRecord);
        });
        if (self.lookUpUIElementById) {
            for (var key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if (self.lookUpUIElementById[key].isRequired != self.lookUpUIElementById[key].forceRequired) {
                        self.lookUpUIElementById[key].isRequired = self.lookUpUIElementById[key].forceRequired;
                        self.isCustomElementUpdated = true;
                    }
                    if ( self.name == "ncIdentification") {
                        if (self.lookUpUIElementById[key].orignalIsLocked != self.lookUpUIElementById[key].isLocked) {
                            self.lookUpUIElementById[key].orignalIsLocked = self.lookUpUIElementById[key].isLocked;
                            self.isCustomElementUpdated = true;
                        }
                        if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                            self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                            self.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    getLetterSplitGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.letterSplitColumns(this.vari[0]);
        gridConfig.allowColumnReordering = false;
        gridConfig.allowEditing = false;
        gridConfig.allowExporting = false;
        gridConfig.allowFiltering = false;
        gridConfig.allowGrouping = false;
        gridConfig.allowSelectAll = false;
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.stateStoring = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.editing = {
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.height = 350;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onCellPrepared = (e) => {
            $log.info('onCellPrepared', e);
            if (e.rowType === "data" && e.column.command === 'select' && self.disabledValues.indexOf(e.data.ncLetter) > -1) {
                var instance = e.cellElement.find('.dx-select-checkbox').dxCheckBox("instance");
                instance.option("disabled", true);
                e.cellElement.off();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.splitSelectCount = e.selectedRowsData.length;
            if (e.currentSelectedRowKeys && e.currentSelectedRowKeys.length > 0) {
                self.updateDisabled(e.currentSelectedRowKeys[0].ncLetter, true);
            } else if (!self.deselecting) {
                self.updateDisabled(e.currentDeselectedRowKeys[0].ncLetter, false);
            } else {
                self.deselecting = false;
            }
            let disabledKeys = e.selectedRowKeys.filter(i => self.disabledValues.indexOf(i.ncLetter) > -1);
            if (disabledKeys.length > 0) {
                self.deselecting = true;
                e.component.deselectRows(disabledKeys);
            }
            e.component.repaint();
        };

        return gridConfig;
    }

    letterSplitColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'disposition',
                "caption":   lang.DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   lang.CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            }
        ];
        return columns;
    }

    getTraceableSplitGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.traceableSplitColumns(this.vari[0]);
        gridConfig.allowColumnReordering = false;
        gridConfig.allowEditing = false;
        gridConfig.allowExporting = false;
        gridConfig.allowFiltering = false;
        gridConfig.allowGrouping = false;
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.stateStoring = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.editing = {
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.height = 350;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onSelectionChanged = (e) => {
            this.splitSelectCount = e.selectedRowsData.length;
            $log.info('onSelectionChanged', e, this.splitSelectCount);
        };

        return gridConfig;
    }

    traceableSplitColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang.TRACE_CODE
            }
        ];
        return columns;
    }

    getLetterLists() {
        this.letterLists = {};
        let nc = this.domain.getNcData();
        if ( nc && nc.serialCreate && nc.serialCreate.length) {
            for (let i = 0; i < nc.serialCreate.length; i++) {
                let item = nc.serialCreate[i];
                if (this.letterLists[item.ncLetter]) {
                    this.letterLists[item.ncLetter].push(item.ncTransactSn);
                } else {
                    this.letterLists[item.ncLetter] = [ item.ncTransactSn ];
                }
            }
        }
    }

    emptyLetterCheck(selected) {
        let message = null;
        //
        this.getLetterLists();
        let tsn = null;
        let letter = null;
        let reduceLists = angular.copy(this.letterLists);
        let keys = Object.keys(reduceLists).sort();
        for (let i = 0; i < selected.length; i++) {
            let item = selected[i].transactSn;
            for (let j = 0; j < keys.length; j++) {
                let key = keys[j];
                let arr = reduceLists[key];
                let ai = arr.findIndex( (val) => {
                    return val == item;
                });
                if (ai > -1) {
                    arr.splice(ai, 1);
                }
            }
        }
        for (let i = 0; i < keys.length - 1; i++) {
            let key = keys[i];
            if (reduceLists[key].length < 1) {
                tsn = this.letterLists[key][this.letterLists[key].length - 1];
                letter = key;
                break;
            }
        }
        if ( tsn ) {
            let nc = this.domain.getNcData();
            let sm = nc.serialMaster.find( (item) => {
                return item.transactSn == tsn;
            });
            message = this.vari[0].SERIAL_SELECTED_CANNOT_BE_SPLIT;
            let tname;
            if (sm.serialNumber) {
                tname = sm.serialNumber;
            } else {
                let arr = [];
                arr.push(sm.lotCode ? sm.lotCode : "");
                arr.push(sm.dateCode ? sm.dateCode : "");
                arr.push(sm.heatCode ? sm.heatCode : "");
                arr.push(sm.traceCode ? sm.traceCode : "");
                tname = arr.join(":");
            }
            message = message.replace("%1%", tname);
            message = message.replace("%2%", letter);
        }
        return message;
    }

    splitNcTraceable(request) {
        return this.dataService.splitNcTraceable( request ).then( result => result.data );
    }

    splitNcLetter(request) {
        return this.dataService.splitNcLetter( request ).then( result => result.data );
    }

    saveNcData(rec) {
        this.validateNcWorkFlowHoldStatus(rec, this.domain.ncData.serialMaster).then(() => {
            this.ncRecord = rec;
            if (this.ncRecord.ncPo) {
                this.ncRecord.ncPo = (this.ncRecord.ncPo).toUpperCase();
            }
            this.ncRecord.businessUnit = this.ncRecord.businessUnit ? this.ncRecord.businessUnit : this.userData.businessUnit;
            this.ncRecord.ncType = this.ncRecord.ncType ? this.ncRecord.ncType : this.domain.getNcType().typeCode;
            this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev ? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;

            let ncRecordParams = {};
            ncRecordParams.nonconformance = angular.copy(this.ncRecord);
            if (this.ncRecord && this.ncRecord.ncLotControlled == "T" && this.domain &&  this.domain.ncData && this.domain.ncData.ncStatus != "NEW") {
                ncRecordParams.isLotControlled = true;
            } else {
                ncRecordParams.isLotControlled = false;
            }

            if (this.ncRecord && this.ncRecord.ncSerials == "T" && this.domain &&  this.domain.ncData && this.domain.ncData.ncStatus != "NEW") {
                ncRecordParams.isSerialized = true;
            } else {
                ncRecordParams.isSerialized = false;
            }
            if (ncRecordParams.nonconformance.ncDateCreat) {
                ncRecordParams.nonconformance.ncDateCreat = this.dateToFrmtDateDetailed(ncRecordParams.nonconformance.ncDateCreat);
            } else {
                ncRecordParams.nonconformance.ncDateCreat = $('#ncDateCreat').val() ? $('#ncDateCreat').val() : null;
            }
            if (ncRecordParams.nonconformance.dueDate) {
                ncRecordParams.nonconformance.dueDate = this.dateToFrmtDate(ncRecordParams.nonconformance.dueDate);
            } else {
                ncRecordParams.nonconformance.dueDate = $('#dueDate').val() ? $('#dueDate').val() : null;
            }

            ncRecordParams.loginId = this.userData.loginId;
            ncRecordParams.businessUnit = this.userData.businessUnit;
            ncRecordParams.isNcCreating = this.domain.isNcCreating;
            ncRecordParams.isNcUpdating = this.domain.isNcUpdating;
            ncRecordParams.isNcHoldOrRelUpdating = this.domain.isNcHoldOrRelUpdating;
            ncRecordParams.isNcTypeModified = this.domain.ncTypeModified;
            ncRecordParams.ncsn = this.ncRecord.ncsn ? this.ncRecord.ncsn : 0;

            //ncRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            ncRecordParams.serialMaster = this.domain.ncData.serialMaster;

            this.dataService.saveNcIdentification(ncRecordParams)
                .then(data => {
                    data = data.data;
                    $log.info('saveNcDataToDb Received: ', data);
                    let message = data.message;
                    if (message) {
                        this.handleValidationErrors(message);
                    } else {
                        this.domain.isNcUpdating = false;
                        if (this.ncWorkflowUpdated) {
                            this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
                        }
                    }
                });
        });
    }

    loadWoOperationsListIfWorkFlowUpdatedFromSFE() {
        this.ncWorkflowUpdated = false;
        this.ncscope.$emit("UPDATE_STEP_NC_STATUS");
    }

    workFlowActive() {
        let pwadminExt = this.getPwadminExt();
        if (this.domain.ncType && this.domain.ncType.enableNcHold && this.domain.ncData && this.domain.ncData.ncStatus) {
            this.isWorkflowEnabled = (this.domain.ncType.enableNcHold == "T" || this.domain.ncType.activateOutboundWorkflow == "T") ? true : false;
        } else {
            this.isWorkflowEnabled = false;
        }
        if (this.domain.ncData && this.domain.ncData.ncStatus) {
            this.isWorkflowReadOnly = !(this.isWorkflowEnabled && this.domain.ncData.ncStatus == "WD" && this.domain.userHasEditAccess && this.domain.relatedNcTypeAllowsEdit)
                || ( !pwadminExt ||  pwadminExt.allowModifyNcWorkflow === "F");
        } else {
            this.isWorkflowReadOnly = true;
        }
        return this.isWorkflowEnabled;
    }

    getPwadminExt() {
        let ncPwadmin = this.domain.getPwadmin();
        if (!ncPwadmin) {
            return null;
        }
        if (!ncPwadmin.ncPwadminExt) {
            ncPwadmin.ncPwadminExt = {
                'allowModifyNcWorkflow': "T"
            };
        }
        return ncPwadmin.ncPwadminExt;
    }

    openWorkflowModal() {
        this.currentWorkflow = {};
        this.ncRecord = this.domain.getNcData().ncRecord;
        if (this.ncRecord.ncsn) {
            this.focusId = "";
            //set temp values for NC data for binding
            this.currentWorkflow.operationCode = this.ncRecord.operationCode;
            this.currentWorkflow.stepOrder = this.ncRecord.stepOrder;
            this.currentWorkflow.stepOrderSub = this.ncRecord.stepOrderSub;
            this.currentWorkflow.holdOperationCode = this.ncRecord.holdOperationCode;
            this.currentWorkflow.holdStepOrder = this.ncRecord.holdStepOrder;
            this.currentWorkflow.holdStepOrderSub = this.ncRecord.holdStepOrderSub;
            this.currentWorkflow.reworkOperationCode = this.ncRecord.reworkOperationCode;
            this.currentWorkflow.reworkStepOrder = this.ncRecord.reworkStepOrder;
            this.currentWorkflow.reworkStepOrderSub = this.ncRecord.reworkStepOrderSub;
            angular.element('#workflowModal').modal('show');
        }
    }

    cancelWorkflow() {
        angular.element('#workflowModal').modal('hide');
    }

    workflowWarningClickOk() {
        angular.element('#workflowModal').modal('show');
    }

    saveWorkflow() {
        let params = {
            "businessUnit":        this.ncRecord.businessUnit,
            "workOrder":           this.ncRecord.workOrder,
            "holdOperationCode":   this.currentWorkflow.holdOperationCode,
            "holdStepOrder":       this.currentWorkflow.holdStepOrder,
            "holdStepOrderSub":    this.currentWorkflow.holdStepOrderSub,
            "reworkOperationCode": this.currentWorkflow.reworkOperationCode,
            "reworkStepOrder":     this.currentWorkflow.reworkStepOrder,
            "reworkStepOrderSub":  this.currentWorkflow.reworkStepOrderSub,
        };

        this.dataService.validateNcWorkFlow(params).then(data => {
            if (data.data.message) {
                this.focusId = data.data.message;
                let field = (this.focusId == "reworkOperationCode") ? "REWORK" : "HOLD";
                this.warningMessage = this.getVariMessage("OP_DOES_NOT_EXIST_ROUTING");
                this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage(field));
                angular.element('#workflowWarningMess').modal('show');
            } else {
                angular.element('#workflowModal').modal('hide');
                if (this.ncRecord.operationCode != this.currentWorkflow.operationCode ||
                    this.ncRecord.stepOrder != this.currentWorkflow.stepOrder ||
                    this.ncRecord.holdOperationCode != this.currentWorkflow.holdOperationCode ||
                    this.ncRecord.holdStepOrder != this.currentWorkflow.holdStepOrder ||
                    this.ncRecord.holdStepOrderSub != this.currentWorkflow.holdStepOrderSub ||
                    this.ncRecord.reworkOperationCode != this.currentWorkflow.reworkOperationCode ||
                    this.ncRecord.reworkStepOrder != this.currentWorkflow.reworkStepOrder ||
                    this.ncRecord.reworkStepOrderSub != this.currentWorkflow.reworkStepOrderSub) {
                    this.ncRecord.operationCode = this.currentWorkflow.operationCode;
                    this.ncRecord.stepOrder = this.currentWorkflow.stepOrder;
                    this.ncRecord.holdOperationCode = this.currentWorkflow.holdOperationCode;
                    this.ncRecord.holdStepOrder = this.currentWorkflow.holdStepOrder;
                    this.ncRecord.holdStepOrderSub = this.currentWorkflow.holdStepOrderSub;
                    this.ncRecord.reworkOperationCode = this.currentWorkflow.reworkOperationCode;
                    this.ncRecord.reworkStepOrder = this.currentWorkflow.reworkStepOrder;
                    this.ncRecord.reworkStepOrderSub = this.currentWorkflow.reworkStepOrderSub;
                    this.domain.isNcUpdating = true;
                    if (this.domain.isShopFloorNc) {
                        this.ncWorkflowUpdated = true;
                    }
                    this.saveNcData(this.ncRecord);
                }
            }
        });
    }

    stepOrderFindHold() {
        this.workFlowStepFind = "hold";
        this.domain.findFormLoaded.stepOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openStepOrderFindForm(this, this.ncRecord.workOrder);
        }, 0);
    }

    stepOrderFindRework() {
        this.workFlowStepFind = "rework";
        this.domain.findFormLoaded.stepOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openStepOrderFindForm(this, this.ncRecord.workOrder);
        }, 0);
    }

    stepOrderFindFormGridClickOK(selectedRow) {
        if (selectedRow.length > 0 && selectedRow[0].workOrder) {
            if (this.workFlowStepFind == "hold") {
                this.currentWorkflow.holdStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.holdOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.holdStepOrderSub = selectedRow[0].stepOrderSub;
            } else if (this.workFlowStepFind == "rework") {
                this.currentWorkflow.reworkStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.reworkOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.reworkStepOrderSub = selectedRow[0].stepOrderSub;
            }
            this.workFlowStepFind = "";
        }
    }

    checkIfSupplierNeeded(currentLineItem, causeCodeList, causeCodePopName, modalId) {
        if (this.ncType.typeSrRate == 'T' && this.ncType.alwChargeSupplierCauseCode == 'F') {
            let causeCodesWithChargeSup = causeCodeList.filter(row => row.causeCode == currentLineItem[causeCodePopName] && row.chargeV == 'T');
            if (causeCodesWithChargeSup.length > 0 && !this.ncRecord.ncSupplier) {
                this.warningMessage = this.vari[0].IF_YOU_ARE_USING_A_CAUSE_CODE_THAT_HAS_CHARGE_SUPPLIER_WITH_FAILURE_SET_TO_TRUE_YOU_MUST_ENTER_A_SUPPLIER_ON_THE_IDENTIFICATION_TAB;
                angular.element( '#' + modalId ).modal( 'show' );
                return true;
            }
            return false;
        }
        return false;
    }

    // Getting Purchasing Detail data

    getPurchasingDetailInfo() {
        this.purchasingDetailsData = [];
        let ncRecord = this.domain.getNcData().ncRecord;
        if (ncRecord && ncRecord.ncRecNum && ncRecord.ncPo && ncRecord.ncLn > 0) {
            let params = {
                "businessUnit":   ncRecord.businessUnit,
                "receiverNumber": ncRecord.ncRecNum,
                "poNumber":       ncRecord.ncPo,
                "poLine":         ncRecord.ncLn
            };
            this.dataService.getPurchasingDetailForByReceiver(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] || data.data.message;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    this.purchasingDetailsData = data.data.receipts || [];
                    angular.element("#purchasingDetailModal").modal("show");
                    this.loadPurchasingDetailGrid();
                }
            });
        } else {
            this.warningMessage = this.vari[0].REQUIRED_FIELD_MISSING_FOR_GETTING_PURCHASING_DETAILS;
            angular.element('#warningMessNc').modal('show');
        }
    }

    loadPurchasingDetailGrid() {
        this.purchasingDetailGridContainer = this.enums.PURCHASING_DETAILS_FOR_NC_CONTAINER;
        this.purchasingDetailGenericName = this.enums.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME;
        this.purchasingDetailGridConfig = this.getPuchasingDetailGridConfig();
    }

    getPuchasingDetailGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getReceiptsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        gridConfig['stateStoring'] = initGridStateStoring(this, this.purchasingDetailGridContainer, this.purchasingDetailGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.purchasingDetailGridContainer, this.purchasingDetailGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    getReceiptsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption":   lang.TRANSACTION_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption":   lang.PO_DISTRIBUTION_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "caption":   lang.PROJECT_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'taskId',
                "caption":   lang.TASK_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption":   lang.QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption":   lang.QUANTITY_DELIVERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption":   lang.QUANTITY_CANCELED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOpen',
                "caption":   lang.QUANTITY_OPEN,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRejected',
                "caption":   lang.QUANTITY_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_MRB,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDestroyed',
                "caption":   lang.QUANTITY_DESTROYED,
            },
            {
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption":   lang.HOST_MRP_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   lang.HOST_LAST_IMP_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION,
            }
        ];
        return columns;
    }

    getEditorConfigDocRev() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.isNcUpdating = true;
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.documentReversalCommentModel',
            "readOnly": 'vm.isScreenReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    setNcTypeToNcProcessReportType() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.ncProcessTypeList == null || this.domain.ncProcessTypeList.length < 1) {
            this.dataService.getNcProcessReportTypeList(params).then(data => {
                console.log(data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempNcProcessTypeList = [];
                    if (data.data.processReportList) {
                        tempNcProcessTypeList = data.data.processReportList.sort((a, b) => a.ncRptTypeOrder - b.ncRptTypeOrder);
                    }
                    this.domain.ncProcessTypeList = tempNcProcessTypeList;
                    if (this.domain.ncTypeToNcProcessReportList == null || this.domain.ncTypeToNcProcessReportList.length < 1) {
                        this.dataService.getNcTypeToNcProcessReportType(params).then(data => {
                            console.log(data);
                            if (data.message) {
                                let warningMessage = data.message;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.ncTypeToNcProcessReportList = data.data.ncTypeToNcProcessReportList;
                                this.filterReportSetup();
                            }
                            let processReportSetup = this.domain.ncProcessTypeList.find(item => item.ncRptType == this.processReport.reportType);
                            this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
                        });
                    }
                }
            });
        } else {
            this.filterReportSetup();
        }
    }

    filterReportSetup() {
        let selectedNcType = [];
        if (this.processReport.reportOption == "selectedCurNc") {
            selectedNcType.push(this.domain.ncData.ncType);
        } else if (this.processReport.reportOption == "selectedNc") {
            selectedNcType = this.domain.allSelectedListRows.map(item => item.ncType);
        } else {
            selectedNcType = this.domain.ncResults.map(item => item.ncType);
        }

        this.filterNcTypeProccessReportListBystatus = this.domain.ncProcessTypeList;
        for (let i = 0; i < this.domain.allSelectedListRows.length; i++) {
            if (this.domain.allSelectedListRows[i].ncStatus == 'NEW') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'SPR') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'WPD') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'WCA') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'WD') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'WA') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'WCL') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'CLS') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            } else if (this.domain.allSelectedListRows[i].ncStatus == 'VD') {
                this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
            }
        }

        let reportTypeRelList = this.domain.ncTypeToNcProcessReportList
            .filter(item => selectedNcType.includes(item.ncType))
            .map(item => item.ncRptType);

        this.reportTypeList = this.filterNcTypeProccessReportListBystatus.map(item => item.ncRptType);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0) {
            this.processReport.reportType = this.reportTypeList[0];
        }
        this.ncProcessReportTypeChanged();
    }

    checkNcReportStyleAvailableAtStatus (ncStatus) {
        switch (ncStatus) {
            case "NEW":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportNew === 'T');
                break;
            case "SPR":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportSpr === 'T');
                break;
            case "WPD":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportWpd === 'T');
                break;
            case "WCA":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportWca === 'T');
                break;
            case "WD":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportWd === 'T');
                break;
            case "WA":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportWa === 'T');
                break;
            case "WCL":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportWcl === 'T');
                break;
            case "CLS":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportCls === 'T');
                break;
            case "VD":
                this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item.allowReportVd === 'T');
                break;
            default:
                break;
        }
    }

    ncReportOptionChanged() {
        console.log("ncReportOptionChanged");
        this.reportTypeList = [];
        this.processReport.reportType = '';
        this.processReport.onlySelectedLines = false;
        if (this.processReport.reportOption == "listOfAllNc") {
            this.reportTypeDisable = true;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = true;
        } else if (this.processReport.reportOption == "selectedCurNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "allNcInCq") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "selectedNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        }
        this.useSupplierEmailChanged();
    }

    ncProcessReportTypeChanged() {
        console.log('NC Process Setup Changed');
        let processReportSetup = this.domain.ncProcessTypeList.find(item => item.ncRptType == this.processReport.reportType);
        this.ncProcessReport = processReportSetup ? processReportSetup : {};
        //this.processReport.includePopUpInformation = processReportSetup ? processReportSetup.defaultPopupCheckbox == 'T' : false;
        this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
    }

    clearSelectedLetterAndLine() {
        this.domain.currentSelectedLine = "";
        this.domain.currentSelectedLetter = "";
    }

    getUserCanViewPage ( thisScope, normalTab ) {
        return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
    }

    openZoomMemoForm(text) {
        this.refToMemoText = text;
        angular.element("#zoomMemoForNcLetterModal").modal("show");
    }

    openNcLetterModal() {
        this.ncDiscDesc = "";
        this.ncDispInst = "";
        this.ncLetterListGridData = {};
        this.currentSelectedNcLetter = null;
        this.ncLetterListGridContainer = this.enums.NCLETTER_LIST_CONTAINER;
        this.ncLetterListGenericName = this.enums.NCLETTER_LIST_GENERIC_NAME;
        this.ncLetterListGridConfig = this.getNcLetterListGridConfig(this);
        if (this.domain.ncData) {
            this.ncLetterListGridData = angular.copy(this.domain.ncData.viewLetterList);
            this.hideNcLineDFields();
        }
        this.initNcLetterAttachmentSettings();
        angular.element("#selectNcLetterModal").modal("show");
    }

    hideNcLineDFields() {
        if (this.domain.getPwadmin().allowViewWdPriorToWcl === "F" && this.domain.ncData.ncStatus !== "WCL" && this.domain.ncData.ncStatus !== "CLS") {
            this.ncLetterListGridData = this.ncLetterListGridData.map(item => {
                item.lineNumber = null;
                item.dispCauseCode = null;
                item.dispDisposition = null;
                item.dispLineQty = null;
                item.costOfQuality = null;
                return item;
            });
        }
    }

    initNcLetterAttachmentSettings() {
        this.ncDispInstAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ncDiscDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    getNcLetterListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getNcLetterListGridColumns(this.vari[0]);
        gridConfig.showBorders = true;
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (self.ncLetterListGridData && self.ncLetterListGridData.length > 0) {
                e.component.selectRowsByIndexes(0);
                self.currentSelectedNcLetter = self.ncLetterListGridData[0];
                self.getAllMemoTextForNcLetter();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            self.currentSelectedNcLetter = self.ncLetterListGridData[self.ncLetterListGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.currentSelectedNcLetter = e.data;
                self.getAllMemoTextForNcLetter();
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.ncLetterListGridContainer, self.ncLetterListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ncLetterListGridContainer, self.ncLetterListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getAllMemoTextForNcLetter() {
        if (this.currentSelectedNcLetter) {
            this.ncDispInstAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.dispAttachmentGrp;
            this.ncDiscDescAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.discAttachmentGrp;
            this.ncDiscDesc = this.ncGetMemoText(this.currentSelectedNcLetter.nclineMtsn, "ncDiscDesc");
            this.ncDispInst = this.ncGetMemoText(this.currentSelectedNcLetter.dispMtsn, "ncDispInst");
        }
    }

    ncGetMemoText(id, key) {
        let params = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         id,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getMemoText(params).then(data => {
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this[key] = data.data.text;
            }
        });
    }

    getNcLetterModalEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.readOnly = true;
        editorConfig.height = 400;
        return editorConfig;
    }

    getNcLetterListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'discLineQty',
                "caption":   lang.DISC_LINE_QTY,

            },
            {
                "alignment": 'center',
                "dataField": 'discCauseCode',
                "caption":   lang.DISC_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'discDisposition',
                "caption":   lang.DISC_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DISC_DEFECT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   lang.DISC_DEFECT_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DISC_DEFECT_LOCATION,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "caption":   lang.DISC_COMPLAINT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.DISC_PROCESS_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'corrCode',
                "caption":   lang.CACO_CORR_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'caCode',
                "caption":   lang.CACO_CA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispCauseCode',
                "caption":   lang.DISP_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispDisposition',
                "caption":   lang.DISP_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'dispLineQty',
                "caption":   lang.DISP_LINE_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'costOfQuality',
                "caption":   lang.DISP_COST_OF_QUALITY,
            },
            {
                "alignment": 'center',
                "dataField": 'physicalQty',
                "caption":   lang.WCLS_PHYSICAL_QTY,
            }
        ];
        return columns;
    }

    updateLockStatus(lockSn, lockByOther) {
        if (lockByOther == false && !this.isNullOrEmpty(this.domain.ncsnLock) && this.domain.ncData && this.domain.ncData.ncRecord && this.domain.ncsnLock == this.domain.ncData.ncRecord.ncsn) {
            this.setRecord(this.domain.ncData.ncRecord, this.Scope);
        }
        this.domain.lockedNcsn = lockSn;
        if (this.domain.ncData && this.domain.ncData.ncRecord && lockByOther) {
            // Used to determine if record was in locked state by another user and is no longer in locked state
            // We must reload (setRecord() to ensure that we have the latest revision)
            this.domain.ncsnLock = this.domain.ncData.ncRecord.ncsn;
        } else {
            this.domain.ncsnLock = null;
        }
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

    canEditThisRecord(record) {
        let setup = this.domain.ncData.ncTypeObject;
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.ncStatus == 'WCL'
                && setup.restrictCls == 'T' && !this.isSameLoginIdOrValidApprGrpMember(currentLoginId, record.ncWhoResp, this.enums.MODULE_NAME.NC));
    }

    startStampClickEvent(element) {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    element.dataSource[element.bindValue] = this.frmtDateToDate(result.data.currentDate, true);
                    this.ncscope.$broadcast('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.ncscope.$broadcast('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    validateNcWorkFlowHoldStatus(ncRecord, serialMasterList) {
        let deferred = this.$q.defer();
        if (!serialMasterList || serialMasterList.length == 0
            || this.domain.ncType.enableNcHold == "F" || !this.domain.isNcCreating) {
            deferred.resolve();
        } else {
            let serialList = [];
            serialMasterList.forEach(serial => {
                if (!this.isNullOrEmpty(serial.serialNumber)) {
                    serialList.push(serial.serialNumber);
                }
            });
            let params = {
                "workOrder":     ncRecord.workOrder,
                "operationCode": ncRecord.operationCode,
                "stepOrder":     ncRecord.stepOrder,
                "stepOrderSub":  ncRecord.stepOrderSub,
                "serialList":    serialList,
                "moduleType":    "NC",
                "businessUnit":  this.userData.businessUnit
            };
            this.domain.findFormLoaded.ncWorkflow = true;
            setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
                openNcWorkflowHoldStatusPrompt(this, params, deferred);
            }, 0);
        }
        return deferred.promise;
    }

    isShopFloorNcViewOnly() {
        return this.domain.isShopFloorNc && lodash.get(this, 'userData.menuAccessMap.SFEfrmSfeProcess822.accessType', 'V') !== 'E';
    }

    ncWorkFlowHoldStatusPromptOkClicked() {
        this.timeout(() => {
            this.domain.findFormLoaded.ncWorkflow = false;
        }, 0);
    }

    openPopup67() {
        this.getNcPopup67Data();
        angular.element("#popUp67Modal").modal("show");
    }

    updateDecimalPlace(popupObjectField) {
        if (this.popup67Obj[popupObjectField]) {
            this.popup67Obj[popupObjectField] = this.popup67Obj[popupObjectField].toFixed(1).replace(/(\.0+|0+)$/, '');
            this.popup67Obj[popupObjectField] = Number(this.popup67Obj[popupObjectField]);
        }
    }

    updateDecimalPlace2(popupObjectField) {
        if (this.popup67Obj[popupObjectField]) {
            this.popup67Obj[popupObjectField] = this.popup67Obj[popupObjectField].toFixed(2).replace(/(\.0+|0+)$/, '');
            this.popup67Obj[popupObjectField] = Number(this.popup67Obj[popupObjectField]);
        }
    }

    costOfUnitChanged() {
        if (this.popup67Obj.scrapRejectUnitCost) {
            this.popup67Obj.scrapRejectUnitCost = this.popup67Obj.scrapRejectUnitCost.toFixed(2).replace(/(\.0+|0+)$/, '');
            this.popup67Obj.scrapRejectUnitCost = Number(this.popup67Obj.scrapRejectUnitCost);
        }
        if (this.popup67Obj.scrapRejectUnitCost && this.popup67Obj.scrapRejectTotalUnits) {
            this.popup67Obj.scrapRejectTotalCost = this.popup67Obj.scrapRejectUnitCost * this.popup67Obj.scrapRejectTotalUnits;
            if (this.popup67Obj.scrapRejectTotalCost) {
                this.popup67Obj.scrapRejectTotalCost = Number(this.popup67Obj.scrapRejectTotalCost);
            }
        } else if (this.popup67Obj.scrapRejectTotalCost) {
            this.popup67Obj.scrapRejectTotalCost = null;
        }
    }

    getNcPopup67Data() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.dataService.getNcPopup67Data(params)
            .then(data => {
                $log.info('NcPopup67Data: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gDllFormsRec = data.data.gDllFormsRec;
                    this.popup67Obj = data.data.ncCostPopup;
                }
            });
    }

    updateNcCostPopupData() {
        if (this.ncLineItem.popupComplete == 'F') {
            this.ncLineItem.popupComplete = 'T';
            this.dataModified();
        }
        let params = { ...this.popup67Obj };
        this.dataService.updateNcCostPopupData(params)
            .then(data => {
                $log.info('popUp75PnList: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
    }

    prepareSplitLetterList() {
        let response = [];
        if (this.domain.getNcData().nclinesD && this.domain.getNcData().nclinesD.length > 0) {
            response = this.domain.getNcData().nclinesD.map(line => {
                let ncline = this.domain.getNcData().nclines.find(letter => letter.ncLetter == line.ncLetter);
                return {
                    "lineQty":        line.lineQty,
                    "ncLetter":       line.letterAndLine,
                    "disposition":    line.disposition,
                    "causeCode":      line.causeCode,
                    "defectCode":     ncline.defectCode,
                    "defectLocation": ncline.defectLocation,
                    "onlyLetter":     ncline.ncLetter
                };
            });
        } else {
            response = this.domain.getNcData().nclines.map(letter => {
                return {
                    "lineQty":        letter.lineQty,
                    "ncLetter":       letter.ncLetter + "1",
                    "disposition":    "",
                    "causeCode":      letter.causeCode,
                    "defectCode":     letter.defectCode,
                    "defectLocation": letter.defectLocation,
                    "onlyLetter":     letter.ncLetter
                };
            });
        }
        return response;
    }

    validateSplitByLetter(selectedLetters) {
        var deferred = this.$q.defer();
        let splitQty = selectedLetters.map(o=>o.lineQty).reduce((a, b)=>a + b);
        let origNcQty = this.domain.ncData.ncRecord.ncQtyNc;
        let newNcQty = origNcQty - splitQty;
        let failed = newNcQty < 1;

        if (!failed) {
            for (let i in this.domain.getNcData().nclines) {
                let letter = this.domain.getNcData().nclines[i];
                let index = selectedLetters.findIndex(l => l.onlyLetter == letter.ncLetter);
                if ( (index == -1 && letter.lineQty > newNcQty && letter.lineQty != origNcQty)
                    || (index > -1 && letter.lineQty - splitQty > newNcQty)) {
                    failed = true;
                    break;
                }
            }
        }

        if (!failed && this.domain.getNcData().nclinesD && this.domain.getNcData().nclinesD.length > 0) {
            for (let i in this.domain.getNcData().nclinesD) {
                let line = this.domain.getNcData().nclinesD[i];
                let index = selectedLetters.findIndex(l => l.ncLetter == line.letterAndLine);
                if (index == -1 && line.lineQty > newNcQty && line.lineQty != origNcQty) {
                    failed = true;
                    break;
                }
            }
        }

        if (failed) {
            let message = this.getVariMessage("CANNOT_SPLIT_NC_LETTER_WILL_LEAVE_PARTIAL_QTY");
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            deferred.reject();
        } else {
            deferred.resolve(newNcQty);
        }
        return deferred.promise;
    }

    checkCommonEligibilityToUpdateConfig() {
        return lodash.get(this, 'domain.ncTypeObject.allowConfigUpdateRr', null) == 'T'
        && lodash.get(this, 'userData.businessUnitObj.materialTransaction') != 'T'
        && lodash.get(this, 'domain.ncData.seralized', null) == true
        && lodash.get(this, 'userData.menuAccessMap.SNfrmSnConfiguration5.accessType', null) == 'E';
    }

    isDispositionPromptForConfigUpdate(ncLineItem, dispCodeList) {
        let dispositionCode = lodash.get(ncLineItem, 'disposition');
        let dispCodeObj = dispCodeList.find(item => item.disCode == dispositionCode);
        return dispCodeObj && dispCodeObj.promptForConfigUpdate == 'T';
    }

    isEligibleToInitUpdateTC(ncLineItem, dispCodeList) {
        return this.checkCommonEligibilityToUpdateConfig()
        && ncLineItem && ncLineItem.dispPn && ncLineItem.dispPnSn
        && this.isDispositionPromptForConfigUpdate(ncLineItem, dispCodeList);
    }

    async initiateUpdateConfiguration(serialList, ncPartNumber, subAssyPartNumber, subAssySerialNumber) {
        let response = await this.getUpperLevelsForUpdate(serialList, ncPartNumber, subAssyPartNumber, subAssySerialNumber);
        let upperLevels = response.upperLevels;
        let isSuccess = response.isSuccess;
        if (isSuccess) {
            if (upperLevels && upperLevels.length > 0) {
                this.setFieldsForPopulatingUpdateTcModal(upperLevels, serialList, subAssyPartNumber, subAssySerialNumber);
            } else {
                this.domain.updateConfigFromModalPromise.resolve([]);
            }
        }
    }

    async setFieldsForPopulatingUpdateTcModal(upperLevels, serialList, subAssyPartNumber, subAssySerialNumber) {
        let isSuccess = await this.getSnPwAdmin();
        if (isSuccess) {
            this.domain.upperLevelsForTcUpdate = upperLevels;
            this.domain.assignedSerialListForTcUpdate = serialList;
            this.domain.subAssyPartNumberForTcUpdate = subAssyPartNumber;
            this.domain.subAssySerialNumberForTcUpdate = subAssySerialNumber;
            this.domain.currentIndexOfSerialForTcUpdate = 0;
            this.domain.updateTcModalOpened = false;
            this.setSubAssyPartAndSerialInMessage();
            this.populateUpdateTcModal();
        }
    }

    populateUpdateTcModal() {
        if (this.domain.currentIndexOfSerialForTcUpdate == this.domain.assignedSerialListForTcUpdate.length) {
            angular.element('#updateTraceableConfigModal').modal('hide');
            this.domain.updateConfigFromModalPromise.resolve([]);
        } else {
            let assignSerialNumber = this.domain.assignedSerialListForTcUpdate[this.domain.currentIndexOfSerialForTcUpdate];
            this.domain.currentUpperLevelForTcUpdate = this.domain.upperLevelsForTcUpdate.find(item => item.ulSerialNumber == assignSerialNumber);
            if (this.domain.currentUpperLevelForTcUpdate) {
                this.refreshUpdateTraceableConfigurationModal();
                if (!this.domain.updateTcModalOpened) {
                    this.openUpdateTcModal();
                    this.domain.updateTcModalOpened = true;
                }
            } else {
                this.domain.currentIndexOfSerialForTcUpdate++;
                this.populateUpdateTcModal();
            }
        }
    }

    async okClickedOnUpdateTcModal() {
        if (this.isFieldsArePopulatedForAssociatedUpdateOptions()) {
            if (this.domain.updateTcModalRecord.replacePartNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.updateTcModalRecord.replacePartNumber);
            }
            let isSuccess = true;
            if (this.domain.updateTcModalRecord.updateOption != "doNotUpdate") {
                isSuccess = await this.updateTraceableConfiguration(this.domain.currentUpperLevelForTcUpdate);
            }
            if (isSuccess) {
                this.domain.currentIndexOfSerialForTcUpdate++;
                this.populateUpdateTcModal();
            }
        }
    }

    getUpperLevelsForUpdate(serialList, ncPartNumber, subAssyPartNumber, subAssySerialNumber) {
        let upperLevels = [];
        let isSuccess = false;
        let params = {
            "serialNumberList":    serialList,
            "partNumber":          ncPartNumber,
            "subAssyPartNumber":   subAssyPartNumber,
            "subAssySerialNumber": subAssySerialNumber,
            "businessUnit":        this.userData.businessUnit
        };
        return this.dataService.getUpperLevelListForUpdateFromNc(params).then(res => res.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                isSuccess = false;
            } else {
                upperLevels = data.snUpperLevelList;
                isSuccess = true;
            }
            return {
                "upperLevels": upperLevels,
                "isSuccess":   isSuccess
            };
        });
    }

    async updateTraceableConfiguration(upperLevel) {
        let isSuccess = true;
        let params = {
            "ulsn":                upperLevel.ulsn,
            "ulRev":               upperLevel.ulRev,
            "subAssyPartNumber":   this.domain.subAssyPartNumberForTcUpdate,
            "subAssySerialNumber": this.domain.subAssySerialNumberForTcUpdate,
            "replacePartNumber":   lodash.get(this, 'domain.updateTcModalRecord.replacePartNumber'),
            "replaceSerialNumber": lodash.get(this, 'domain.updateTcModalRecord.replaceSerialNumber'),
            "ncsn":                lodash.get(this, 'domain.ncData.ncsn'),
            "ncType":              lodash.get(this, 'domain.ncData.ncType'),
            "ncTypeRev":           lodash.get(this, 'domain.ncData.ncTypeRev'),
            "ncBusinessUnit":      lodash.get(this, 'domain.ncData.businessUnit'),
            "updateOption":        lodash.get(this, 'domain.updateTcModalRecord.updateOption'),
            "businessUnit":        this.userData.businessUnit
        };
        let data = await this.dataService.updateTraceableConfigurationFromNc(params).then(res => res.data);
        if (data.message) {
            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            if (data.message == "ASSOCIATED_UPPER_LEVEL_TRACEABLE_CONFIGURATION_IS_LOCKED_AND_CANNOT_BE_UPDATED") {
                isSuccess = true;
            } else {
                isSuccess = false;
            }
        }
        return isSuccess;
    }

    refreshUpdateTraceableConfigurationModal() {
        this.domain.updateTcModalRecord = {};
        this.domain.updateTcModalRecord.updateOption = "removeLlSerialNumber";
    }

    setSubAssyPartAndSerialInMessage() {
        this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL = this.vari[0].TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION;
        this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL = this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL.replace('%1%', this.domain.subAssyPartNumberForTcUpdate).replace('%2%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.vari[0].REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.vari[0].REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.vari[0].REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssyPartNumberForTcUpdate).replace('%2%', this.domain.subAssySerialNumberForTcUpdate);
    }

    isFieldsArePopulatedForAssociatedUpdateOptions() {
        let isPopulated = true;
        if (this.isNullOrEmptyString(this.domain.updateTcModalRecord.replaceSerialNumber) && this.isReplaceSerialNumEnabled()) {
            isPopulated = false;
            this.messageDialogBoxService
                .show(this.getVariMessage("PLEASE_ENTER_A_REPLACEMENT_SERIAL_NUMBER_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $('#replaceSerialId').trigger('focus'));
        } else if (this.isNullOrEmptyString(this.domain.updateTcModalRecord.replacePartNumber) && this.isReplacePartNumEnabled()) {
            isPopulated = false;
            this.messageDialogBoxService
                .show(this.getVariMessage("PLEASE_ENTER_A_REPLACEMENT_PART_NUMBER_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $('#replacePartId').trigger('focus'));
        }
        return isPopulated;
    }

    isReplaceSerialNumEnabled() {
        return this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlSerialNumber" || this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlPartAndSerialNumber";
    }

    isReplacePartNumEnabled() {
        return this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlPartAndSerialNumber" && this.domain.snPwadmin && this.domain.snPwadmin.allowChangeNontraceFields == 'T';
    }

    updateConfigOptionChanged() {
        this.domain.updateTcModalRecord.replaceSerialNumber = null;
        if (this.isReplacePartNumEnabled()) {
            this.domain.updateTcModalRecord.replacePartNumber = this.domain.subAssyPartNumberForTcUpdate;
        } else {
            this.domain.updateTcModalRecord.replacePartNumber = null;
        }
    }

    openUpdateTcModal() {
        angular.element('#updateTraceableConfigModal').modal('show');
        this.timeout(() => {}, 10);
    }

    //get SN PwAdmin Data
    getSnPwAdmin() {
        let isSuccess = false;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSnPwAdmin(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.snPwadmin = data.data.snPwadmin;
                isSuccess = true;
            }
            return isSuccess;
        });
    }

    cancelClickedOnUpdateTcModal() {
        this.domain.currentIndexOfSerialForTcUpdate++;
        this.populateUpdateTcModal();
    }

    openPartNumberFindFromUpdateTC() {
        this.domain.findFormLoaded.partNumber = true;
        this.domain.updateTcModalRecord.isFromUpdateTcModal = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK (selectedRow) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (this.domain.updateTcModalRecord.isFromUpdateTcModal) {
            this.domain.updateTcModalRecord.replacePartNumber = selectedRow[0].partNumber;
            this.domain.updateTcModalRecord.isFromUpdateTcModal = false;
        }
    }

    openSerialAssignFindForm() {
        this.domain.findFormLoaded.serialAssign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element("#serialAssignQuery").modal("show");
            openSerialAssignFindForm(this);
        }, 0);
    }

    serialAssignFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.serialnum) {
            this.domain.updateTcModalRecord.replaceSerialNumber = selectedRow.serialnum;
        }
    }

    showNcAuditTrails() {
        this.auditCustomElementListByScreenName = {};
        this.auditCustomElementDataListByAuditIndex = {};

        this.loadAuditCustomElements().then(() => {
            this.showAuditTrail('NC', this.ncsn);
        });
    }

    populateDataSegmentsForAudit(param) {
        let self = this;
        param.screenName = this.getScreenNameByTableNameForAudit(param.tableName);
        let selectedAuditRecord = param.selectedAuditRecord;
        let elementIdList = [];
        if (this.auditCustomElementListByScreenName && this.auditCustomElementListByScreenName[param.screenName]) {
            elementIdList = this.auditCustomElementListByScreenName[param.screenName].map(element => element.elementId);
        }

        this.loadAuditCustomElementsData(param).then(() => {
            let customElementsData = [];
            elementIdList.forEach(elementId => {
                let maxDataSegmentDocRevision = Math.max.apply(Math, this.auditCustomElementDataListByAuditIndex[param.auditTrailIndex].map(element => {
                    return (
                        element.elementId != elementId ||
                        element.docRevision > selectedAuditRecord.revision ||
                        (element.ncLetter ? element.ncLetter != selectedAuditRecord.ncLetter : false) ||
                        (element.lineNumber ? element.lineNumber != selectedAuditRecord.lineNumber : false)
                    ) ? -1 : element.docRevision;
                }));

                if (maxDataSegmentDocRevision && maxDataSegmentDocRevision != -1) {
                    let segmentListByCurrentElementId = this.auditCustomElementDataListByAuditIndex[param.auditTrailIndex].filter(element => {
                        return (
                            element.elementId == elementId &&
                            element.docRevision == maxDataSegmentDocRevision &&
                            (element.ncLetter ? element.ncLetter == selectedAuditRecord.ncLetter : true) &&
                            (element.lineNumber ? element.lineNumber == selectedAuditRecord.lineNumber : true)
                        );
                    });

                    let maxDataSegmentRevision = Math.max.apply(Math, segmentListByCurrentElementId.map(element => element.revision));
                    segmentListByCurrentElementId = segmentListByCurrentElementId.filter(element => element.revision == maxDataSegmentRevision);

                    if (segmentListByCurrentElementId.length > 0) {
                        customElementsData.push(segmentListByCurrentElementId[0]);
                    }
                }
            });

            this.auditCustomElementDataObj = {};
            this.assignUILayoutDataSources(this.auditCustomElementListByAuditIndex[param.auditTrailIndex]);
            this.assignAuditCustomDataToElement(customElementsData, param.auditTrailIndex);

            // to fix "data-segment value not populating" issue
            setTimeout(function() {
                self.ncscope.$apply();
            });
        });
    }

    loadAuditCustomElements() {
        let params = {
            "moduleFk":     this.domain.ncType.ncTypePk,
            "moduleRev":    this.domain.ncType.typeRev,
            "moduleSn":     this.ncsn,
            "businessUnit": this.domain.ncData.businessUnit,
            "moduleName":   "NC"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(data => {
                let message = data.data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.elements && data.data.elements.length > 0) {
                        for (let i = 0; i < data.data.elements.length; i++) {
                            data.data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.data.elements[i], true, true);
                            if (this.isNullOrUndefined(this.auditCustomElementListByScreenName[data.data.elements[i].screenName])) {
                                this.auditCustomElementListByScreenName[data.data.elements[i].screenName] = [];
                            }
                            this.auditCustomElementListByScreenName[data.data.elements[i].screenName].push(data.data.elements[i]);
                        }
                    }
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    loadAuditCustomElementsData(param) {
        let elementIdList = [];
        if (this.auditCustomElementListByScreenName && this.auditCustomElementListByScreenName[param.screenName]) {
            elementIdList = this.auditCustomElementListByScreenName[param.screenName].map(element => element.elementId);
            this.auditCustomElementListByAuditIndex[param.auditTrailIndex] = angular.copy(this.auditCustomElementListByScreenName[param.screenName]);
        }

        if (this.auditCustomElementDataListByAuditIndex[param.auditTrailIndex] &&
            this.auditCustomElementDataListByAuditIndex[param.auditTrailIndex].length > 0) {
            return Promise.resolve(true);
        }

        if (param.selectedAuditRecord && param.selectedAuditRecord.ncsn && elementIdList.length > 0) {
            let requestParams = {
                "elementId":    elementIdList,
                "screenName":   param.screenName,
                "ncsn":         param.selectedAuditRecord.ncsn,
                "businessUnit": param.selectedAuditRecord.businessUnit
            };

            return this.dataService.getSavedCustomElementAuditDataForNc(requestParams).then(data => {
                let message = data.data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.customElementsData) {
                        for (let i = 0; i < data.data.customElementsData.length; ++i) {
                            if (this.isNullOrUndefined(data.data.customElementsData[i].docRevision)) {
                                data.data.customElementsData[i].docRevision = 0;
                            }
                        }
                        this.auditCustomElementDataListByAuditIndex[param.auditTrailIndex] = data.data.customElementsData;
                    } else {
                        this.auditCustomElementDataListByAuditIndex[param.auditTrailIndex] = [];
                    }
                }
            });
        } else {
            this.auditCustomElementDataListByAuditIndex[param.auditTrailIndex] = [];
            return Promise.resolve(true);
        }
    }

    assignAuditCustomDataToElement(dataFromDb, auditTrailIndex) {
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.auditCustomElementListByAuditIndex[auditTrailIndex].length; j++) {
                    if (dataFromDb[i].elementId == this.auditCustomElementListByAuditIndex[auditTrailIndex][j].elementId) {
                        switch (this.auditCustomElementListByAuditIndex[auditTrailIndex][j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                            case 'receiverInterface':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.auditCustomElementDataObj[dataFromDb[i].elementId] = data.text;
                                    });
                                } else {
                                    this.auditCustomElementDataObj[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp && this.auditCustomElementListByAuditIndex[auditTrailIndex][j].attachmentSettings) {
                                    this.copyAttachmentFromSourceModuleToDestModule("NC", dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                        "NC", this.userData.businessUnit).then(data => {
                                        this.auditCustomElementListByAuditIndex[auditTrailIndex][j].attachmentSettings.attachmentGrp = data;
                                    });
                                }
                                break;
                            case 'number':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = this.frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.auditCustomElementDataObj[dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate(dataFromDb[i].startTime, true);
                                this.auditCustomElementDataObj[dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    getScreenNameByTableNameForAudit(tableName) {
        switch (tableName) {
            case "NonconformHist":
                return "ncIdentification";
            case "NclineHist":
                return "ncDiscrepancy";
            case "NclineDHist":
                return "ncDisposition";
            case "NclineCHist":
                return "ncCauseCorrectiveAction";
            case "NclineClsHist":
                return "ncClosure";
            default:
                return "";
        }
    }

    getDocRevision(ncLineItem, ncLineList) {
        let docRevision = 0;
        if (ncLineItem && ncLineList) {
            for (let i = 0; i < ncLineList.length; i++) {
                if (ncLineItem.ncLetter == ncLineList[i].ncLetter && (ncLineList[i].lineNumber ? ncLineItem.lineNumber == ncLineList[i].lineNumber : true)) {
                    docRevision = ncLineList[i].revision;
                    break;
                }
            }
        }
        return docRevision;
    }

    setCustomElementsReadOnlyLogic(isReadOnly) {
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    this.lookUpUIElementById[key].isReadOnly = isReadOnly;
                    if (this.lookUpUIElementById[key].elementType == 'attachmentbarWithTextarea') {
                        this.lookUpUIElementById[key].attachmentSettings.isViewOnly = isReadOnly;
                    }
                }
            }
        }
    }

    getForceReassignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceservice.getForceReassignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.forceReassignContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                //this.setData( e.component.getSelectedRowsData( 0 )[0] );
            } else {
                //this.setData( e.component.getSelectedRowsData( 0 ) );
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getForceReassignGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                //this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    forceReassignClickCancel() {
        angular.element('#forceReassignModal').modal('hide');
    }

    forceReassignClickOk() {
        let dataGrid = getGridInstance(this.forceReassignContainer);
        let selectedRow = dataGrid.getSelectedRowsData(0)[0];
        if (selectedRow && selectedRow != null && selectedRow.loginid && selectedRow.loginid != null) {
            angular.element('#forceReassignModal').modal('hide');
            this.doReverseNc(this.reassignComments, selectedRow.loginid);
        }
    }

    checkMultipleRecordsWithSameSupplierSelected() {
        return this.domain.allSelectedListRows.length >= 1 &&
            !this.domain.allSelectedListRows.some(record =>
                record.ncSupplier != this.domain.allSelectedListRows[0].ncSupplier
                || record.siteCode != this.domain.allSelectedListRows[0].siteCode);
    }

    getVendorContactAndSend() {
        let params = {
            "supplier":     this.domain.allSelectedListRows[0].ncSupplier,
            "siteCode":     this.domain.allSelectedListRows[0].siteCode,
            "contactType":  this.ncProcessReport.massEmailSelection,
            "businessUnit": this.userData.businessUnit
        };

        this.nonconformanceservice.getVendorContactInfoForMassEmail(params)
            .then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let emailData = {
                        "emailTo":      this.ncProcessReport.massEmailSelection == "R" ? data.vQualEmail : data.contact2Email,
                        "emailSubject": this.ncProcessReport.ncHeaderSubject,
                        "bodyHeader":   this.ncProcessReport.ncHeaderMessage,
                        "emailFrom":    this.ncProcessReport.ncHeaderFrom
                    };
                    openEmailReport(this, this.prepParamsForReport(), 'NcReportRequestDTO', emailData);
                }
            } );
    }
    getTaskPlanTemplates(disposition) {
        this.ncRecord = this.domain.getNcData().ncRecord;
        let request = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  disposition,
            "businessUnit": this.userData.businessUnit
        };
        return this.nonconformanceservice.getTaskPlanTemplate( request )
            .then( data => {
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return [];
                } else {
                    return data.taskPlanTemplates;
                }
            } );
    }
    getNcTypeTaskPlanTemplates() {
        this.ncData = this.domain.getNcData();
        let request = {
            "ncType":           this.ncData.ncType,
            "dispositionCodes": [],
            "businessUnit":     this.userData.businessUnit
        };
        lodash.forEach(this.ncData.ncPreDispCodes, (dispCodes) => {
            request.dispositionCodes.push(dispCodes.disCode);
        });
        return this.nonconformanceservice.getNcTypeTaskPlanTemplates( request )
            .then( data => {
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return [];
                } else {
                    return data.ncTypeTaskPlanTemplates;
                }
            } );
    }
    checkDispositionCodeTaskPlanRelExists(disposition, ncTypeTaskPlanTemplates) {
        let dispCodeRelExist = 'F';
        lodash.forEach(ncTypeTaskPlanTemplates, (property) => {
            if (lodash.get(property, "disposition") === disposition) {
                dispCodeRelExist =  'T';
            }
        });
        return dispCodeRelExist;
    }
    isNCDescriptionTaskPlanTextRequired(detailTaskPlanReq, disposition, ncTypeTaskPlanTemplates) {
        this.ncRecord = this.domain.getNcData().ncRecord;
        return detailTaskPlanReq === 'T' && (!this.ncRecord.ncType.activateTaskPlanningDis || this.ncRecord.ncType.activateTaskPlanningDis === 'F')
        && this.checkDispositionCodeTaskPlanRelExists(disposition, ncTypeTaskPlanTemplates) === 'T';
    }

    disableIconsForViewOnlyUsers(allElements) {
        if ((this.isFromNcUIConfig && this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") || !this.isWebAdminAndFromUiConfig()) {
            allElements.forEach(elements => {
                this.disableValidationIcons(elements);
            });
        }
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromNcUIConfig);
    }

    setReadOnlyFlagForSupplierRestrictedUser() {
        this.readOnlyForSupplierRestrictedUser = false;
        let deferred = this.$q.defer();
        if (this.userData.restrictSupplier) {
            this.isValidUserForSupplierSite(this.ncRecord.ncSupplier, this.ncRecord.siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode,
                this.ncRecord.ncWhoResp, this.userData.businessUnit, this.enums.MODULE_NAME.NC, this.userData.loginId).then(isValid => {
                if (!isValid) {
                    this.readOnlyForSupplierRestrictedUser = true;
                }
                deferred.resolve();
            });
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorNc && (lodash.get(this, 'domain.externalDomain.sfeViewOnly', true) || !lodash.get(this, 'domain.externalDomain.userHasSkill', false)));
    }

    invalidGoingToStateForSFETestInspection() {
        return this.domain.isShopFloorNc
        && (!super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance") || super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance.sfenclist"));
    }

    invalidGoingToStateForSNTestInspection() {
        return this.domain.stateToReturn == "app.testinspect.testinspectcreate"
        && (!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist"));
    }
}

export default NonconformanceController;
