// LINT_TAG E6A68AB35AA77EEEA7DEF67D910F626E189C25D9A0C78A329FEE4D9C1F21B27D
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

    riSetupData() {
        let params = {
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSIConfig(params)
            .then(result => {
                if (result.data.message) {
                    this.$state.go('error', {
                        data: result.data.message
                    });
                } else {
                    this.domain.setRiSetup(result.data.riSetup);
                }
            });
    }


    getPwAdmin() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }

        this.dataService.getSiPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.$state.go('error', {
                        data: data.message
                    });
                } else {
                    this.domain.setRiPwAdmin(data.data.riPwAdmin);
                    this.domain.setPsPwAdmin(data.data.psPwAdmin);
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
        // TODO:
        return false;
    }

    isFieldReadOnly() {
        // TODO:
        return false;
    }

    setDefaultValue() {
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
            specGrpOrd: '1',
            commGrpOrd: '1',
            pgrpGrpOrd: '1',
            clauseGrpOrd: '1',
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
    }

}

export default RiParametersController;
