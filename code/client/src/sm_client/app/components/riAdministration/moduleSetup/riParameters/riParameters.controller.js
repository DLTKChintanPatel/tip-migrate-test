// LINT_TAG BBB17D93CF33CFF7268273CE12F4B8135BE49EB04BE7AC05B18D54D685342EA5
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class RiParametersController extends ComponentController {
    constructor(name, riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = riParametersDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.riParametersService = riParametersService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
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
    }

    getRiSetup() {
        let params = {
            businessUnit: this.userData.businessUnit
        }
        return this.riParametersService.getRiSetup(params)
            .then(data => {
                if (data.message) {
                    this.$state.go('error', {
                        data: data.message
                    });
                } else {
                    this.domain.setRiSetup(data.riSetup);
                    this.domain.revisionHistoryData = data.historyList;
                }
            });
    }

    checkNavigationValidity() {
        // TODO:
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        // TODO: show warning modal
    }

    valueChanged() {
        this.domain.recordIsEdited = true;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    // TODO: show warning modal
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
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
        return !this.domain.recordIsEdited || this.domain.isScreenReadOnly;
    }

    isFieldReadOnly() {
        return !this.domain.recordIsEdited || this.domain.isScreenReadOnly;
    }

    getDefaultValue() {
        let defaultValue = {
            activateSrcInsp: 'F',
            prntNonReqInsp: 'F',
            dispRiNcBthHst: 'B',
            activateTimeTrac: 'T',
            activatePurchDetail: 'D',
            firstReceipt: 'F',
            forceFiIfFirst: 'F',
            activateFirstArticle: 'F',
            forceFiIfFirstArticle: 'F',
            activateFaiRslt: 'F',
            notifyFai: 'F',
            newFaiMonthsNoReceipts: '',
            deactivateFaiForCots: 'F',
            srStatusNotify: '',
            srStatusNotify2: '',
            srStatusNotify3: '',
            srStatusPrevent: '',
            srStatusPrevent2: '',
            srStatusPrevent3: '',
            dfltContact1: '',
            dfltContact2: '',
            labelSn: 0,
            labelPrompt: 'F',
            allowLblPrintingStarted: 'F',
            usingNcTrace: 'T',
            preventCompleteWoNc: 'F',
            holdOpenInMrb: 'F',
            allowNcWoMrb: 'F',
            activatePurchOutbound: 'F',
            enableConfigUpdate: 'F',
            critInstToNc: 'F',
            critInstHeaderToNc: 'F',
            critRmrkToNc: 'F',
            critRmrkHeaderToNc: 'F',
            outboundArdType: 'D',
            reqArdOrNc: 'F',
            ardNumAtTrace: 'F',
            allowDefectCode: 'T',
            frcDefectCodeFailCrit: 'N',
            useProjectToProgram: 'F',
            allowAutoGenTraceCode: 'F',
            traceCodeMethod: 'L',
            lastShortValueUsed: 'AAAAA',
            useDefIfnoCrit: 'T',
            noCritCmnt1: 'No Inspection Criteria Exist for this Inspection. Please Contact your Supervisor',
            autofillRcvrCrit: 'N',
            statusRequired: 'T',
            reqResultText: 'N',
            reqPassFail: 'M',
            alwPfEdAftMeas: 'P',
            useSupOrPnCert: 'B',
            requireSerialMeasurements: 'T',
            ignoreCritCert: 'T',
            activatePlanningCheck: 'F',
            dfltCritStatus: '',
            specGrpOrd: 1,
            commGrpOrd: 1,
            pgrpGrpOrd: 1,
            clauseGrpOrd: 1,
            reqCritApproval: 'F',
            reqApprovalDiff: 'F',
            approvalGroup: '',
            skipactive: 'F',
            skipLotReject: 'F',
            skipLotScrap: 'F',
            skipLotMrb: 'F',
            skipLotEmailTo: '',
            insertAutoSamp: 'F',
            allowAllNcSamp: 'F',
            ncStatusRate: '',
            activateSamplingOverride: 'F',
            numGoodRiSampOverride: 30,
            numNcStopSampOverride: '1',
            numBadRiStopSampOverride: '1',
            riGoodRcpts: '',
            riGoodDays: '',
            riInitAutoLevel: '',
            ncBadQty: '',
            ncBadDays: '',
            dayOverrideTight: '',
            excludePn: '',
            z14StopSampling: 'T',
            z14NumStopSamp: 10,
            lockoutZCritAql: 'T',
            lockoutZCritInspLevel: 'T',
            z14InitSampLvl: 'Z14N',
            initMinorSampLvl1916: '',
            initMajorSampLvl1916: '',
            riGoodDays1916: '',
            riBadDays1916: '',
            sampMthdDflt: '%',
            aqlDflt: '',
            inspLevelDflt: '',
            asSampMthdDflt: '%',
            asAqlDflt: '',
            riDfltInspLevel: '',
            asPrcntQtyDflt: '',
            inspTypeDflt: 'L',
            recOrPartPrior: 'R',
            dfltClearDay: '',
            defUnits: '',
            country: '',
            countryOfMelt: '',
            skipCoOfOrigin: 'F',
            skipCoOfMelt: 'F',
            dfltKeyRelVal: 'N/A',
            ignorePartRev: 'T',
            substPartRev: 'N/A',
            autofillManWSup: 'F',
            useItemMasterPartGroup: 'F',
            useItemMasterPartFamily: 'F',
            useItemMasterCommRefNum: 'F',
            firstRcptKeyRel: 'S',
            skipLotKeyRel: 'S',
            autoSampKeyRel: 'S'
        }
        return defaultValue;
    }

    loadCommentsMemo(){
        return this.getMemoText(this.domain.currentSelectedRevision.commentsMtsn).then(res => {
            this.domain.currentSelectedRevision.commentsText = res;
        }).catch(err => {
            this.warningMessage = err;
        });
    }

    loadPageHeaderMemo(){
        return this.getMemoText(this.domain.currentSelectedRevision.pageHeaderMtsn).then(res => {
            this.domain.currentSelectedRevision.pageHeaderText = res;
        }).catch(err => {
            this.warningMessage = err;
        });
    }

    loadPageFooterMemo(){
        return this.getMemoText(this.domain.currentSelectedRevision.pageFooterMtsn).then(res => {
            this.domain.currentSelectedRevision.pageFooterText = res;
        }).catch(err => {
            this.warningMessage = err;
        });
    }

    getMemoText(mtsn) {
        return new Promise((res, rej) => {
            if (this.domain.currentSelectedRevision) {
                let riMemoTextRequestDTO = {
                    "moduleType": "RI",
                    "rStatus": "A",
                    "mtsn": mtsn,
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

}

export default RiParametersController;
