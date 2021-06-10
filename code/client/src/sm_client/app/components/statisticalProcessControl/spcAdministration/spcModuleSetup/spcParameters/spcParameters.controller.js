// LINT_TAG 27D1D970E9C292A2396E591159A516D03185FBEAFF8DF08A3FD13E978E3F3D04
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class SpcParametersController extends ComponentController {
    constructor(name, spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.spcParametersService = spcParametersService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = spcParametersDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.$state.previousState.name.includes("app.statisticalprocesscontrol.spcparameters")) {
            this.domain.clear();
        }
        this.domain.readOnly = !this.userData.menuAccessMap.SPCfrmSpcSetup481 || this.userData.menuAccessMap.SPCfrmSpcSetup481.accessType !== 'E';
        $log.info("SpcParameters:", this);
        if (!this.vari) {
            this.initLanguage(timeout);
        }

        super.activate();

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
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.mapSourceGridData.length - 1;
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('SPC_PARAMETERS_RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.mapSourceGridData && !this.domain.creatingNewRecord && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.mapSourceGridData && !this.domain.creatingNewRecord && this.domain.currentRecordIndex < this.domain.mapSourceGridData.length - 1;
    }

    createNewSpcParameters() {
        this.domain.currentSelectedOriginalRecord = this.domain.currentSelectedRecord;
        if (this.domain.originalGridData.length < 1) {
            this.domain.currentSelectedRecord = {
                "skipToNext":                  "F",
                "wdsBarCode":                  "F",
                "skipObviousOutValue":         false,
                "varContrlLimits":             "F",
                "machValidate":                "N",
                "maxMinFactor":                null,
                "defaultSubgroups":            25,
                "recordIpMeasure":             "F",
                "recordRiMeasure":             "F",
                "operationValidate":           "O",
                "dfltKeyValue":                "N/A",
                "businessUnit":                this.userData.businessUnit,
                "commentsMtsn":                null,
                "attachmentGrp":               0,
                "removeRsltForFromri":         "N",
                "removeRsltForFromip":         "N",
                "activateControlRulesValue":   false,
                "weco1OutsideZoneAValue":      false,
                "weco2Of3SuccInZoneAValue":    false,
                "weco4Of5SuccInZoneBValue":    false,
                "weco8SuccInZoneCValue":       false,
                "weco9SuccInZoneCValue":       false,
                "weco6ConsTrendValue":         false,
                "weco14ConsAltValue":          false,
                "weco8ConsNotInZoneCValue":    false,
                "weco15ConsInZoneCValue":      false,
                "sendRiViolationEmailValue":   false,
                "sendIpViolationEmailValue":   false,
                "sendShopViolationEmailValue": false,
                "riEmailRecipient":            null,
                "ipEmailRecipient":            null,
                "shopEmailRecipient":          null,
                "commentsText":                null,
                "commentsUpdated":             false
            };
            this.domain.creatingNewRecord = true;
        } else {
            if (this.domain.mapSourceGridData.some(item => item.spcsetupSn > this.domain.currentSelectedRecord.spcsetupSn)) {
                let warningMessage = this.vari[0].SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedOriginalRecord);
                        this.domain.currentSelectedRecord.spcsetupSn = Math.max(...this.domain.originalGridData.map(item => item.spcsetupSn)) + 1;
                        this.domain.creatingNewRecord = true;
                        this.domain.currentSelectedRecord.revisionDate = null;
                        this.domain.currentSelectedRecord.revisedBy = this.userData.loginId;
                    }
                });
            } else {
                this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedOriginalRecord);
                this.domain.currentSelectedRecord.revisionDate = null;
                this.domain.currentSelectedRecord.revisedBy = this.userData.loginId;
                this.domain.creatingNewRecord = true;
            }
        }

        this.Scope.$broadcast('SPC_PARAMETERS_RECORD_CHANGED');
        this.$state.go('app.statisticalprocesscontrol.spcparameters.spcparametersgeneral');
    }

    cancelChanges() {
        this.clearFlags();
        this.Scope.$broadcast('SPC_PARAMETERS_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.currentSelectedRecord = this.domain.currentSelectedOriginalRecord;
        this.domain.creatingNewRecord = false;
    }

    saveChanges() {
        this.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            "spcSetup":     this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };

        this.spcParametersService.saveSpcSetup(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.spcSetup != null) {
                    this.domain.currentSelectedRecord = data.spcSetup;
                    this.convertDataForUI(this.domain.currentSelectedRecord);
                    this.domain.originalGridData.unshift(data.spcSetup);
                    //his.domain.mapSourceGridData.push(data.spcSetup);
                    this.domain.mapSourceGridData.unshift(data.spcSetup);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedOriginalRecord = this.domain.currentSelectedRecord;
                    this.domain.creatingNewRecord = false;
                    this.Scope.$broadcast('SPC_PARAMETERS_RECORD_CHANGED');
                }
            }
        });
    }

    convertDataForUI(item) {
        //item.revisionDate = this.dateToFrmtDateDetailed(item.revisionDate);
        item.skipObviousOutValue = item.skipObviousOut == 'T' ? true : false;
        item.activateControlRulesValue = item.activateControlRules == 'T' ? true : false;
        item.weco1OutsideZoneAValue = item.weco1OutsideZoneA == 'T' ? true : false;
        item.weco2Of3SuccInZoneAValue = item.weco2Of3SuccInZoneA == 'T' ? true : false;
        item.weco4Of5SuccInZoneBValue = item.weco4Of5SuccInZoneB == 'T' ? true : false;
        item.weco8SuccInZoneCValue = item.weco8SuccInZoneC == 'T' ? true : false;
        item.weco9SuccInZoneCValue = item.weco9SuccInZoneC == 'T' ? true : false;
        item.weco6ConsTrendValue = item.weco6ConsTrend == 'T' ? true : false;
        item.weco14ConsAltValue = item.weco14ConsAlt == 'T' ? true : false;
        item.weco8ConsNotInZoneCValue = item.weco8ConsNotInZoneC == 'T' ? true : false;
        item.weco15ConsInZoneCValue = item.weco15ConsInZoneC == 'T' ? true : false;
        item.sendRiViolationEmailValue = item.sendRiViolationEmail == 'T' ? true : false;
        item.sendIpViolationEmailValue = item.sendIpViolationEmail == 'T' ? true : false;
        item.sendShopViolationEmailValue = item.sendShopViolationEmail == 'T' ? true : false;
    }

    convertDataForServer(item) {
        //item.revisionDate = this.dateToFrmtDateDetailed(item.revisionDate);
        item.skipObviousOut = item.skipObviousOutValue == true ? 'T' : 'F';
        item.activateControlRules = item.activateControlRulesValue == true ? 'T' : 'F';
        item.weco1OutsideZoneA = item.weco1OutsideZoneAValue == true ? 'T' : 'F';
        item.weco2Of3SuccInZoneA = item.weco2Of3SuccInZoneAValue == true ? 'T' : 'F';
        item.weco4Of5SuccInZoneB = item.weco4Of5SuccInZoneBValue == true ? 'T' : 'F';
        item.weco8SuccInZoneC = item.weco8SuccInZoneCValue == true ? 'T' : 'F';
        item.weco9SuccInZoneC = item.weco9SuccInZoneCValue == true ? 'T' : 'F';
        item.weco6ConsTrend = item.weco6ConsTrendValue == true ? 'T' : 'F';
        item.weco14ConsAlt = item.weco14ConsAltValue == true ? 'T' : 'F';
        item.weco8ConsNotInZoneC = item.weco8ConsNotInZoneCValue == true ? 'T' : 'F';
        item.weco15ConsInZoneC = item.weco15ConsInZoneCValue == true ? 'T' : 'F';
        item.sendRiViolationEmail = item.sendRiViolationEmailValue == true ? 'T' : 'F';
        item.sendIpViolationEmail = item.sendIpViolationEmailValue == true ? 'T' : 'F';
        item.sendShopViolationEmail = item.sendShopViolationEmailValue == true ? 'T' : 'F';
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let allowedTab = [ 'spcParametersGeneral', 'spcParametersControl', 'spcParametersComments' ];
        let allowedPath = [ 'app.statisticalprocesscontrol.spcparameters.spcparametersgeneral', 'app.statisticalprocesscontrol.spcparameters.spcparameterscontrol', 'app.statisticalprocesscontrol.spcparameters.spcparameterscomments' ];
        if (allowedTab.indexOf(this.name) != -1) {
            if (!allowedPath.some(item => item == goingToState)) {
                shouldPreventStateChange = this.domain.creatingNewRecord;
            }
        }
        return shouldPreventStateChange;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            }
        }
        return doLogout;
    }

    navToFormViewTab() {
        this.$state.go('app.statisticalprocesscontrol.spcparameters.spcparametersgeneral');
    }
}

export default SpcParametersController;
