// LINT_TAG 3361D64A4C8CDB34EADAE1EB2FF400CBC9C56A7660651D0DDD125E27B3B43F22
'use strict';
import businessUnitSrMonthlyResult from '../businessUnitSrMonthlyResult.controller';
import lodash from 'lodash';
import { openSupplierFindForm } from "../../../../../common/supplierFindForm/supplierFindForm.controller";
import { openPartNumberFindForm } from "../../../../../common/partNumberFindForm/partNumberFindForm.controller";
import { openCommodityFindForm } from "../../../../../common/commodityFindForm/commodityFindForm.controller";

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
        this.messageDialogBoxService = messageDialogBoxService;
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
        this.getSRCategoryList();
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
            this.startMM = parseInt(this.TSrMonthlyResultOptions.MM);
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.YYYY);
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            this.endYYYY = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(0, 4));
            this.endMM = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(5, 7));
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(0, 4));
            this.startMM = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(5, 7));
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbPrevious") {
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
    }

    valueCalcChanged() {
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbSpecific") {
            this.startMM = parseInt(this.TSrMonthlyResultOptions.MM);
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.YYYY);
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            this.endYYYY = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(0, 4));
            this.endMM = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(5, 7));
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(0, 4));
            this.startMM = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(5, 7));
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbPrevious") {
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
        this.valueChanged();
    }

    saveScheduleData() {
        //validate range
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange" &&
             ((this.startYYYY == null || this.startYYYY == undefined || this.startYYYY < 1900) || (this.endYYYY == null || this.endYYYY == undefined || this.endYYYY < 1900) || (this.startMM == null || this.startMM == undefined || this.startMM < 1 || this.startMM > 12) || (this.endMM == null || this.endMM == undefined || this.endMM < 1 || this.endMM > 12)
             || ((this.endYYYY - this.startYYYY) * 12 + (this.endMM - this.startMM) + 1) <= 0)) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_DATE_RANGE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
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
            agentOptionsJson["TSRMnthRsltOptions.Data"].MM = this.startMM.toString();
            agentOptionsJson["TSRMnthRsltOptions.Data"].YYYY = this.startYYYY.toString();
            agentOptionsJson["TSRMnthRsltOptions.Data"].PeriodPerRun = this.periodPerRun;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbPrevious") {
            agentOptionsJson["TSRMnthRsltOptions.Data"].PeriodPerRun = this.periodPerRun;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            let startMM = ("0" + this.startMM).slice(-2);
            //this.startMM = ("0" + this.startMM).slice(-2);
            let endMM = ("0" + this.endMM).slice(-2);
            //this.endMM = ("0" + this.endMM).slice(-2);

            agentOptionsJson["TSRMnthRsltOptions.Data"].DateGreater = this.endYYYY.toString() + "-" + endMM + "-30";
            agentOptionsJson["TSRMnthRsltOptions.Data"].DateLess = this.startYYYY.toString() + "-" + startMM + "-30";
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

    lookUpSupplier() {
        openSupplierFindForm(this, null, false, false);
        angular.element('#supplierQuery').modal('show');
    }

    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        this.TSrMonthlyResultOptions.SupplierNum = row.supplierNumber;
        if (row && row.siteCode) {
            this.TSrMonthlyResultOptions.SiteCode = row.siteCode;
        } else {
            this.TSrMonthlyResultOptions.SiteCode = "";
        }
        this.TSrMonthlyResultOptions.SRCategory = "";
        this.valueChanged();
    }

    lookUpPartNumber() {
        openPartNumberFindForm(this, false);
        angular.element('#partNumberQuery').modal('show');
    }

    partNumberFindFormGridClickOK(rows) {
        angular.element('#partNumberQuery').modal('hide');
        this.TSrMonthlyResultOptions.PartNum = rows[0].partNumber;
        this.valueChanged();
    }

    lookUpCommCode() {
        openCommodityFindForm(this, false);
        angular.element('#commodityQuery').modal('show');
    }

    commodityFindFormGridClickOK(rows) {
        angular.element('#commodityQuery').modal('hide');
        this.TSrMonthlyResultOptions.CommCode = rows[0].commRefNum;
        this.valueChanged();
    }

    getSRCategoryList() {
        let request = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return this.dataService.getSupplierList(request).then(result => {
            if (result.data.srCategoryList) {
                this.srCategoryList = result.data.srCategoryList;
                this.srCategoryList.push('');
            }
        });
    }

    supplierChanged() {
        if (this.TSrMonthlyResultOptions.SupplierNum) {
            let params = {
                "supplier":     this.TSrMonthlyResultOptions.SupplierNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findSupplierList(params).then(data =>{
                let supplierList = data.data.gVendorDataList;
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else if (supplierList && supplierList.length > 0) {
                    this.TSrMonthlyResultOptions.SiteCode = supplierList[0].siteCode;
                } else {
                    this.TSrMonthlyResultOptions.SiteCode = "";
                }
            });
        } else {
            this.TSrMonthlyResultOptions.SiteCode = "";
        }
        this.valueChanged();
    }
}

export default calculateSrController;
