// LINT_TAG 8CE1D9616645D301F4549904A4E48424FA2E1D2D36D8B5197A62C9505CE07AD2
'use strict';
import businessUnitSrMonthlyResult from '../businessUnitSrMonthlyResult.controller';
import lodash from 'lodash';

const AGENT_OPTION_KEY = 'TSRMnthRsltOptions.Data';

class calculateSrController extends businessUnitSrMonthlyResult {
    constructor(businessUnitSrMonthlyResultService, dataService, $state, businessUnitSrMonthlyResultDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('calculateSr', dataService, businessUnitSrMonthlyResultDomain, businessUnitSetupDomain, businessUnitSrMonthlyResultService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitSrMonthlyResultDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.recordIsEdited = false;
        this.interfaceProfiles = [] ;
        this.TSrMonthlyResultOptions = {};

        $scope.$on('CANCEL_SR_MONTHLY_RESULT_CHANGES', () => {
            this.activate();
        });
        $scope.$on('SAVE_SR_MONTHLY_RESULT_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('INITIALIZE_SR_MONTHLY_RESULT_CRON', () => {
            this.activate();
        });
        // this.activate();
    }

    activate() {
        this.queryData = this.domain.agentData;
        this.TSrMonthlyResultOptions = angular.copy(this.domain.agentData.agentOptions['TSRMnthRsltOptions.Data']);
        this.TSrMonthlyResultOptions.SupplierNum = this.TSrMonthlyResultOptions.SupplierNum === "" || !this.TSrMonthlyResultOptions.SupplierNum ?  '<ALL>' : this.TSrMonthlyResultOptions.SupplierNum;
        this.TSrMonthlyResultOptions.PartNum = this.TSrMonthlyResultOptions.PartNum === "" || !this.TSrMonthlyResultOptions.PartNum ?  '<ALL>' : this.TSrMonthlyResultOptions.PartNum;
        this.TSrMonthlyResultOptions.CommCode = this.TSrMonthlyResultOptions.CommCode === "" || !this.TSrMonthlyResultOptions.CommCode ?  '<ALL>' : this.TSrMonthlyResultOptions.CommCode;
        this.TSrMonthlyResultOptions.SRCategory = this.TSrMonthlyResultOptions.SRCategory === "" || !this.TSrMonthlyResultOptions.SRCategory ?  '<ALL>' : this.TSrMonthlyResultOptions.SRCategory;
        this.TSrMonthlyResultOptions.SRCategory_Partnbr = this.TSrMonthlyResultOptions.SRCategory_Partnbr === "" || !this.TSrMonthlyResultOptions.SRCategory_Partnbr ?  '<ALL>' : this.TSrMonthlyResultOptions.SRCategory_Partnbr;
        this.TSrMonthlyResultOptions.SRCategory_CommRef = this.TSrMonthlyResultOptions.SRCategory_CommRef === "" || !this.TSrMonthlyResultOptions.SRCategory_CommRef ?  '<ALL>' : this.TSrMonthlyResultOptions.SRCategory_CommRef;
        this.TSrMonthlyResultOptions.SiteCode = this.TSrMonthlyResultOptions.SiteCode === "" || !this.TSrMonthlyResultOptions.SiteCode ?  '<ALL>' : this.TSrMonthlyResultOptions.SiteCode;
        this.CalcTypeSet = this.TSrMonthlyResultOptions.CalcTypeSet;
        if (this.CalcTypeSet.includes("ctVendor")) {
            this.isBySupplier = true;
        }
        if (this.CalcTypeSet.includes("ctPartNumber")) {
            this.isByPartNumber = true;
        }
        if (this.CalcTypeSet.includes("ctCommRef")) {
            this.isByCommodityCode = true;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbSpecific") {
            this.startMM = this.TSrMonthlyResultOptions.MM;
            this.startYYYY = this.TSrMonthlyResultOptions.YYYY;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            this.startYYYY = this.TSrMonthlyResultOptions.DateGreater.substring(0, 4);
            this.startMM = this.TSrMonthlyResultOptions.DateGreater.substring(5, 7);
            this.endYYYY = this.TSrMonthlyResultOptions.DateLess.substring(0, 4);
            this.endMM = this.TSrMonthlyResultOptions.DateLess.substring(5, 7);
        }
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        agentOptionsJson["TSRMnthRsltOptions.Data"] = angular.copy(this.TSrMonthlyResultOptions);
        agentOptionsJson["TSRMnthRsltOptions.Data"].SupplierNum = this.TSrMonthlyResultOptions.SupplierNum === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.SupplierNum;
        agentOptionsJson["TSRMnthRsltOptions.Data"].PartNum = this.TSrMonthlyResultOptions.PartNum === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.PartNum;
        agentOptionsJson["TSRMnthRsltOptions.Data"].CommCode = this.TSrMonthlyResultOptions.CommCode === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.CommCode;
        agentOptionsJson["TSRMnthRsltOptions.Data"].SRCategory = this.TSrMonthlyResultOptions.SRCategory === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.SRCategory;
        agentOptionsJson["TSRMnthRsltOptions.Data"].SiteCode = this.TSrMonthlyResultOptions.SiteCode === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.SiteCode;
        agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet = "[";
        if (this.isBySupplier) {
            agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += "ctVendor";
        }
        if (this.isByPartNumber) {
            agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += ",ctPartNumber";
        }
        if (this.isByCommodityCode) {
            agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += ",ctCommRef";
        }
        agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += "]";
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbSpecific") {
            agentOptionsJson["TSRMnthRsltOptions.Data"].MM = this.startMM;
            agentOptionsJson["TSRMnthRsltOptions.Data"].YYYY = this.startYYYY;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            if (this.startMM.length == 1) {
                this.startMM = "0" + this.startMM;
            }
            if (this.endMM.length == 1) {
                this.endMM = "0" + this.endMM;
            }
            agentOptionsJson["TSRMnthRsltOptions.Data"].DateGreater = this.startYYYY + "-" + this.startMM + "-30";
            agentOptionsJson["TSRMnthRsltOptions.Data"].DateLess = this.endYYYY + "-" + this.endMM + "-30";
        }
        let agentOptionsString = JSON.stringify(agentOptionsJson);

        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit, // this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };

        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#interfaceProfileWarningModal").modal("show");
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : [];
                    this.TSrMonthlyResultOptions = angular.copy(this.domain.agentData.agentOptions['TSRMnthRsltOptions.Data']);
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }
}

export default calculateSrController;
