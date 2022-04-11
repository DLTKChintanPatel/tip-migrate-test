// LINT_TAG 68FB59BADA49C4A120E153FA25DB350B967FD0242FE3F51D14E8E6952F0AB391
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class RiParametersController extends ComponentController {
    constructor(name, riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = riParametersDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.$state = $state;
        $scope.$state = $state;
        this.userData = this.dataService.getUser().getUserData();
        this.riParametersService = riParametersService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.hasSavedAttachmentBars = false;
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (!this.domain.riPwadmin) {
            this.getRiPwadmin();
        }

        if (!this.$state.previousState.name.includes("app.riparameters")) {
            this.domain.clear();
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function () {
            if (!self.$state.current.name.includes('revisionhistory')) {
                self.domain.loadRiSetupByRevision = false;
                self.getRiSetupVersion(self.domain.currentSelectedRevision).then(()=>{
                    self.segmentScope.$broadcast('RI_SETUP_LOADED');
                })
                    .catch(() => {
                        self.domain.loadRiSetupByRevision = true;
                    });
            }
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["RIfrmRiSetup480"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (this.domain.loadRevisions) {
            this.getRiSetup().then(() => {
                this.initializeCustomDataFields();
                this.domain.loadRevisionHistoryGrid();
                this.domain.loadRevisions = false;
                this.segmentScope.$broadcast('RI_SETUP_LOADED');
            });
        }

        if (!this.$state.current.name.includes('revisionhistory')) {
            if (this.domain.loadRiSetupByRevision) {
                this.domain.loadRiSetupByRevision = false;
                this.getRiSetupVersion(this.domain.currentSelectedRevision).then(()=>{
                    this.segmentScope.$broadcast('RI_SETUP_LOADED');
                })
                    .catch(() => {
                        this.domain.loadRiSetupByRevision = true;
                    });
            }
        }
    }

    getRiSetup() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.riParametersService.getRiSetup(params)
            .then(data => {
                if (data.message) {
                    let message = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setRiSetup(data.riSetup);
                    this.domain.currentRevisionHistoryIndex = 0;
                    this.domain.currentSelectedRevision = angular.copy(data.riSetup);
                    this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
                    this.domain.revisionHistoryData = angular.copy(data.historyList);
                    this.domain.inspectionLevelList = data.inspectionLevelList;
                    this.domain.autoInspectionList = data.autoInspectionList;
                    this.domain.methodList = data.methodList;
                    this.domain.operationStati = data.operationStati;
                    this.dfltCritStatusOptions = this.domain.operationStati.map(row => row.statusCode);
                }
            });
    }

    initializeCustomDataFields() {
        this.domain.currentSelectedRevision.custom1Label = this.domain.currentSelectedRevision.custom1Label || 'Custom 1';
        this.domain.currentSelectedRevision.custom2Label = this.domain.currentSelectedRevision.custom2Label || 'Custom 2';
        this.domain.currentSelectedRevision.custom3Label = this.domain.currentSelectedRevision.custom3Label || 'Custom 3';
        this.domain.currentSelectedRevision.custom1Lock = this.domain.currentSelectedRevision.custom1Lock || 'T';
        this.domain.currentSelectedRevision.custom2Lock = this.domain.currentSelectedRevision.custom2Lock || 'T';
        this.domain.currentSelectedRevision.custom3Lock = this.domain.currentSelectedRevision.custom3Lock || 'T';
    }

    getRiSetupVersion(revisionData) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "risetupSn":    this.domain.recordIsEdited ? this.domain.currentRiSetupSn : revisionData.risetupSn,
        };
        return new Promise((resolve, reject) => {
            this.riParametersService.getRiSetupVersion(params).then(data => {
                if (data.message) {
                    let message = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    reject();
                } else {
                    this.domain.currentSelectedRevision = {
                        ...revisionData,
                        ...data.riSetup,
                    };
                    this.initializeCustomDataFields();
                    this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
                    resolve();
                }
            });
        });
    }

    checkNavigationValidity() {
        return this.domain.recordIsEdited;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#riparameterspwarningmodal').modal('show');
    }

    valueChanged() {
        if (!this.domain.recordIsEdited) {
            let max = 0;
            if (this.domain.revisionHistoryData && this.domain.revisionHistoryData.length) {
                this.domain.revisionHistoryData.forEach(revision => {
                    max = max > revision.risetupSn ? max : revision.risetupSn;
                });
                if (this.domain.currentSelectedRevision.risetupSn < max) {
                    this.showCreateConfirmModal(max + 1);
                } else {
                    this.createRevision(max + 1);
                }
            } else {
                this.createRevision();
            }
        }
        this.domain.recordIsEdited = true;
    }

    showCreateConfirmModal(newRevisionNumber) {
        this.confirmMessage = 'SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE';
        this.confirmMessage = this.vari[0][this.confirmMessage] ? this.vari[0][this.confirmMessage] : this.confirmMessage;
        this.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.createRevision(newRevisionNumber);
            }
        });
    }

    createRevision(newRevisionNumber = 1) {
        let newList = [];
        let  newRevision;
        if (this.domain.revisionHistoryData.length) {
            newRevision = angular.copy(this.domain.currentSelectedRevision);
            newRevision.risetupSn = newRevisionNumber;
            newRevision.revisedBy = this.userData.loginId;
        } else {
            newRevision = this.getDefaultValue();
            newRevision.risetupSn = 1;
            newRevision.revisedBy = this.userData.loginId;
        }
        newList.push(newRevision);
        this.domain.revisionHistoryData = newList.concat(this.domain.revisionHistoryData);
        this.domain.currentRevisionHistoryIndex = 0;
        this.domain.currentSelectedRevision = newRevision;
        this.domain.recordIsEdited = true;
        // if (this.$state.current.name.includes('revisionhistory')) {
        //this.$state.go('app.riparameters.activation'); // WR-VI-35484-0050.01
        // }
        this.segmentScope.$broadcast('CREATE_RI_PARAMETER_REVISION');
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (((super.getGoingToState() == 'app.riparameters.revisionhistory' || !super.getGoingToState().includes('app.riparameters')) && this.checkNavigationValidity())
                        || this.domain.identificationUILayoutChanged || this.domain.traceableResultUILayoutChanged || this.domain.nontraceableResultUILayoutChanged || this.isLanguageEdited()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            $('#' + this.domain.focusId).focus();
            this.domain.focusId = "";
        }
    }

    isFieldDisabled() {
        return this.domain.isScreenReadOnly;
    }

    isFieldReadOnly() {
        return this.domain.isScreenReadOnly;
    }

    getDefaultValue() {
        let defaultValue = {
            "activateSrcInsp":           'F',
            "prntNonReqInsp":            'F',
            "dispRiNcBthHst":            'B',
            "activateTimeTrac":          'T',
            "activatePurchDetail":       'D',
            "firstReceipt":              'F',
            "forceFiIfFirst":            'F',
            "activateFirstArticle":      'F',
            "forceFiIfFirstArticle":     'F',
            "activateFaiRslt":           'F',
            "notifyFai":                 'F',
            "newFaiMonthsNoReceipts":    '',
            "deactivateFaiForCots":      'F',
            "srStatusNotify":            '',
            "srStatusNotify2":           '',
            "srStatusNotify3":           '',
            "srStatusPrevent":           '',
            "srStatusPrevent2":          '',
            "srStatusPrevent3":          '',
            "dfltContact1":              '',
            "dfltContact2":              '',
            "labelSn":                   0,
            "labelPrompt":               'F',
            "allowLblPrintingStarted":   'F',
            "usingNcTrace":              'T',
            "preventCompleteWoNc":       'F',
            "holdOpenInMrb":             'F',
            "allowNcWoMrb":              'F',
            "activatePurchOutbound":     'F',
            "enableConfigUpdate":        'F',
            "critInstToNc":              'F',
            "critInstHeaderToNc":        'F',
            "critRmrkToNc":              'F',
            "critRmrkHeaderToNc":        'F',
            "outboundArdType":           'D',
            "reqArdOrNc":                'F',
            "ardNumAtTrace":             'F',
            "allowDefectCode":           'T',
            "frcDefectCodeFailCrit":     'N',
            "useProjectToProgram":       'F',
            "allowAutoGenTraceCode":     'F',
            "traceCodeMethod":           'L',
            "lastShortValueUsed":        'AAAAA',
            "useDefIfnoCrit":            'T',
            "noCritCmnt1":               'No Inspection Criteria Exist for this Inspection. Please Contact your Supervisor',
            "autofillRcvrCrit":          'N',
            "statusRequired":            'T',
            "reqResultText":             'N',
            "reqPassFail":               'M',
            "alwPfEdAftMeas":            'P',
            "useSupOrPnCert":            'B',
            "requireSerialMeasurements": 'T',
            "ignoreCritCert":            'T',
            "activatePlanningCheck":     'F',
            "dfltCritStatus":            '',
            "specGrpOrd":                1,
            "commGrpOrd":                1,
            "pgrpGrpOrd":                1,
            "clauseGrpOrd":              1,
            "reqCritApproval":           'F',
            "reqApprovalDiff":           'F',
            "approvalGroup":             '',
            "skipactive":                'F',
            "skipLotReject":             'F',
            "skipLotScrap":              'F',
            "skipLotMrb":                'F',
            "skipLotEmailTo":            '',
            "insertAutoSamp":            'F',
            "allowAllNcSamp":            'F',
            "ncStatusRate":              '',
            "activateSamplingOverride":  'F',
            "numGoodRiSampOverride":     30,
            "numNcStopSampOverride":     1,
            "numBadRiStopSampOverride":  1,
            "riGoodRcpts":               '',
            "riGoodDays":                '',
            "riInitAutoLevel":           '',
            "ncBadQty":                  '',
            "ncBadDays":                 '',
            "dayOverrideTight":          '',
            "excludePn":                 '',
            "z14StopSampling":           'T',
            "z14NumStopSamp":            10,
            "lockoutZCritAql":           'T',
            "lockoutZCritInspLevel":     'T',
            "z14InitSampLvl":            'Z14N',
            "initMinorSampLvl1916":      '',
            "initMajorSampLvl1916":      '',
            "riGoodDays1916":            '',
            "riBadDays1916":             '',
            "sampMthdDflt":              '%',
            "aqlDflt":                   '',
            "inspLevelDflt":             '',
            "asSampMthdDflt":            '%',
            "asAqlDflt":                 '',
            "riDfltInspLevel":           '',
            "asPrcntQtyDflt":            '',
            "inspTypeDflt":              'L',
            "recOrPartPrior":            '',
            "dfltClearDay":              '',
            "defUnits":                  '',
            "country":                   '',
            "countryOfMelt":             '',
            "skipCoOfOrigin":            'F',
            "skipCoOfMelt":              'F',
            "dfltKeyRelVal":             'N/A',
            "ignorePartRev":             'T',
            "substPartRev":              'N/A',
            "autofillManWSup":           'F',
            "useItemMasterPartGroup":    'F',
            "useItemMasterPartFamily":   'F',
            "useItemMasterCommRefNum":   'F',
            "firstRcptKeyRel":           'S',
            "skipLotKeyRel":             'S',
            "autoSampKeyRel":            'S',
            "editExpirDate":             'F',
            "checkPartRev":              'N',
            "forceRiMaintCmnts":         'F',
            "invokeTraceControl":        'P',
            "checkDupPnSn":              'M',
            "reqPoLineNumSi":            'F',
            "reqInspectorAttach":        'F',
            "reqInspectorRemarks":       'N',
            "poInspRequiredValidate":    'N',
            "lockInspectionRequired":    'F',
            "gageValidate":              'O',
            "toolNumbersEntered":        'N',
            "alwDtEntOnLot":             'F',
            "enableRiCriteriaImport":    'F',
            "autoCritExpInstr":          'F',
            "reqApprPriorComplete":      'F',
            "lockPartCritCodeFld":       'F',
            "partCritCodeValidate":      'O',
            "appliesToSiPartCritCode":   'F',
            "lockPartGroupFld":          'F',
            "partGroupValidate":         'O',
            "appliesToSiPartGroup":      'F'
        };
        return defaultValue;
    }

    loadCommentsMemo() {
        return this.getMemoText(this.domain.currentSelectedRevision.commentsMtsn).then(res => {
            this.domain.currentSelectedRevision.commentsText = res;
            this.domain.actualCommentsText = res;
        }).catch(err => {
            this.warningMessage = err;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPageHeaderMemo() {
        return this.getMemoText(this.domain.currentSelectedRevision.pageHeaderMtsn).then(res => {
            this.domain.currentSelectedRevision.pageHeaderText = res;
            this.domain.actualPageHeaderText = res;
        }).catch(err => {
            this.warningMessage = err;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPageFooterMemo() {
        return this.getMemoText(this.domain.currentSelectedRevision.pageFooterMtsn).then(res => {
            this.domain.currentSelectedRevision.pageFooterText = res;
            this.domain.actualPageFooterText = res;
        }).catch(err => {
            this.warningMessage = err;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.domain.currentSelectedRevision) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.domain.currentSelectedRevision.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.riParametersService.getMemoText(riMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    getRiPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.riParametersService.getRiPwAdmin(params).then(data => {
            if (data.message) {
                let message = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.riPwadmin = data.riPwadmin;
            }
        });
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default RiParametersController;
