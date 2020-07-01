// LINT_TAG A069AD6B72D217B9EE16541BA124573125BF200E5633EDFCF970DE53A112AE6A
'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class LetterDistributionController extends SupplierManagementController {
    constructor(letterDistributionService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $location, $timeout, restService) {
        super('letterDistribution', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.restService = restService;
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.parent = SupplierManagementController;
        this.letterDistributionService = letterDistributionService;
        this.vari = this.dataService.returnLanguage();

        this.letterSetupTypeList = [];
        this.supplierTypeList = [];
        this.srCategoryList = [];
        this.mrpStatusList = [ '', 'A', 'U', 'D' ];
        this.siteCodeList = [ '<ALL>' ];
        this.siteCode = '<ALL>';
        this.clear();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.getSetupData();
        this.applyMenuItemAccess();
    }

    getSetupData() {
        let params = this.getParamBase();
        this.letterSetupTypeList = this.letterDistributionService.getLetterSetupTypes(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.letterSetupTypeList = data.letterSetupList;
                this.setupType = this.letterSetupTypeList[0];
                $log.info('RESULTS: ', this.letterSetupTypeList);
                this.letterSetupTypeList.sort((a, b) => (a.configName > b.configName) ? 1 : -1);
            });

        this.supplierTypeList = this.letterDistributionService.getSupplierTypeList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.supplierTypeList = data.srVendorTypeList;
                $log.info('RESULTS: ', this.supplierTypeList);
                this.supplierTypeList.sort((a, b) => (a.vendorTypeDesc > b.vendorTypeDesc) ? 1 : -1);
            });

        this.srCategoryList = this.letterDistributionService.getsrCategoryList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.srCategoryList = data.srCategoryList;
                $log.info('RESULTS: ', this.srCatagoryList);
                this.srCategoryList.sort((a, b) => (a.srCategory > b.srCategory) ? 1 : -1);
            });
    }

    validateRequestData() {
        let isValid = true;
        if (!this.yearValidation()) {
            isValid = false;
            angular.element('#warningMess').modal('show');
        } else {
            if (!this.monthValidation()) {
                isValid = false;
                angular.element('#warningMess').modal('show');
            }
        }

        return isValid;
    }

    yearValidation() {
        let isValid = true;
        if (this.year == null) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid year.";
        } else {
            if (this.year.toString().length < 4) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "Please enter a 4 digit year.";
            } else {
                var currDate = new Date();
                if (this.year > currDate.getFullYear()) {
                    isValid = isValid ? false : isValid;
                    this.warningMessage = "The year cannot be greater than the current year.";
                }
            }
        }
        return isValid;
    }

    monthValidation() {
        let isValid = true;
        if (!this.month) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid month.";
        } else {
            var currDate = new Date();
            if (this.year == currDate.getFullYear() && this.month > (currDate.getMonth() + 1)) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "The month and year combination cannot be greater than the current month and year.";
            }
        }
        return isValid;
    }

    sendRequestForReport() {
        let params = this.prepParamsForReport();

        return this.letterDistributionService.sendReport(params)
            .then(data => {
                return data;
            });
    }

    send() {
        if (this.validateRequestData()) {
            this.sendRequestForReport()
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.warningMessage = this.vari[0]['PERFORMANCE_REPORT_SENT'];
                        angular.element('#warningMess').modal('show');
                    }
                });
        }
    }

    downloadFile(newWindow) {
        if (this.validateRequestData()) {
            let form = this.constructDownloadForm();
            form.submit();
            document.body.removeChild(form);
        }
        return;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + 'SupplierPerformance/getLetterDistribution';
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

    clear() {
        this.reportObj = null;
        this.month = (new Date()).getMonth() == 0 ? ((new Date()).getMonth() + 1).toString() : ((new Date()).getMonth()).toString();
        this.year = (new Date()).getFullYear();
        this.limitRating = false;
        this.includeMonth = false;
        this.useSupplier = true;
        this.setupType = this.letterSetupTypeList.length > 0 ? this.letterSetupTypeList[0] : "";
        this.siteCodeList = [ '<ALL>' ];
        this.siteCode = '<ALL>';
        this.includeGraphic = true;
        this.reportOption = "supplier";

        this.supplier = "";
        this.supplierType = "";
        this.printGroup = "";
        this.mrpStatus = "";
        this.srCategory = "";

        this.qualOneMonth = "";
        this.delOneMonth = "";
        this.overallOneMonth = "";
        this.qualThreeMonth = "";
        this.delThreeMonth = "";
        this.overallThreeMonth = "";
        this.qualSixMonth = "";
        this.delSixMonth = "";
        this.overallSixMonth = "";
        this.qualTwelveMonth = "";
        this.delTwelveMonth = "";
        this.overallTwelveMonth = "";
    }

    prepParamsForReport() {
        let params = {};
        params.month = this.month;
        params.year = this.year;
        params.limitRating = this.limitRating ;
        params.includeMonth = this.includeMonth;
        params.useSupplier = this.useSupplier;
        params.setupType = this.setupType ? this.setupType.configName : "";
        params.includeGraphic = this.includeGraphic;
        params.reportOption = this.reportOption;

        params.supplier = this.supplier;
        params.siteCode = this.siteCode;
        params.useAllSiteCodes = this.siteCode == '<ALL>' ? true : false;
        params.businessUnit = this.userData.businessUnit;
        params.supplierType = this.supplierType && this.supplierType.vendorType.trim() !== "" ? this.supplierType.vendorType : "";
        params.printGroup = this.printGroup;
        params.mrpStatus = this.mrpStatus && this.mrpStatus.trim() !== "" ? this.mrpStatus : "";
        params.srCategory = this.srCategory ? this.srCategory.srCategory : "";

        params.qualOneMonth = isNaN(parseInt(this.qualOneMonth)) ? this.qualOneMonth : '=' + this.qualOneMonth;
        params.overallOneMonth = isNaN(parseInt(this.overallOneMonth)) ? this.overallOneMonth : '=' + this.overallOneMonth;
        params.qualThreeMonth = isNaN(parseInt(this.qualThreeMonth)) ? this.qualThreeMonth : '=' + this.qualThreeMonth;
        params.delThreeMonth = isNaN(parseInt(this.delThreeMonth)) ? this.delThreeMonth : '=' + this.delThreeMonth;
        params.overallThreeMonth = isNaN(parseInt(this.overallThreeMonth)) ? this.overallThreeMonth : '=' + this.overallThreeMonth;
        params.qualSixMonth = isNaN(parseInt(this.qualSixMonth)) ? this.qualSixMonth : '=' + this.qualSixMonth;
        params.delSixMonth = isNaN(parseInt(this.delSixMonth)) ? this.delSixMonth : '=' + this.delSixMonth;
        params.overallSixMonth = isNaN(parseInt(this.overallSixMonth)) ? this.overallSixMonth : '=' + this.overallSixMonth;
        params.qualTwelveMonth = isNaN(parseInt(this.qualTwelveMonth)) ? this.qualTwelveMonth : '=' + this.qualTwelveMonth;
        params.delTwelveMonth = isNaN(parseInt(this.delTwelveMonth)) ? this.delTwelveMonth : '=' + this.delTwelveMonth;
        params.overallTwelveMonth = isNaN(parseInt(this.overallTwelveMonth)) ? this.overallTwelveMonth : '=' + this.overallTwelveMonth;

        return params;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( !this.userData.menuAccessMap.SRfrmSRMonthlyLetter35) {
            this.warningMessage = "You are not authorized to access Corrective Action at status 'NEW'.";
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.restrictSupplier) {
            this.setScreenViewOnly();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isLetterDisViewOnly = true;
    }

    getParamBase() {
        return {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "moduleType":   "SR"
        };
    }

    onPaste(event) {
        let value = event.originalEvent.clipboardData.getData('text/plain');
        let numbers = /^[0-9]+$/;

        if (numbers.test(value))  {
            return;
        }

        let symbols = [ '<', '>' ];
        let firstChar = String(value).charAt(0);
        let remaining = String(value).substring(1);

        if (symbols.indexOf(firstChar) < 0)  {
            event.preventDefault();
        } else if (!numbers.test(remaining)) {
            event.preventDefault();
        }
    }

    limitKeypress(event, value) {
        let numbers = [ 48, 49, 50, 51, 52, 53, 54, 55, 56, 57 ];
        let symbols = [ '<', '>' ];

        let characterCode = event.which || event.keyCode;
        let character = String.fromCharCode(characterCode);

        //limit first key press to < or > or a number
        if (value != undefined && value.toString().length == 0) {
            if ((numbers.indexOf(characterCode) < 0) && (symbols.indexOf(character) < 0)) {
                event.preventDefault();
            }
        } else if (numbers.indexOf(characterCode) < 0) {
            event.preventDefault();
        }
    }

    openAmSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        this.supplier = supplierRowData.supplierNumber;
        this.updateSiteCode();
    }

    validateSupplierAndGetSiteCodes() {
        $log.info("validateSupplierAndGetSiteCodes");
    }

    updateSiteCode() {
        this.siteCodeList = [ '<ALL>' ];
        if (this.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.supplier
            };
            this.letterDistributionService.getSupplierSites(params).then(data=>{
                if (data.siteCodeList && data.siteCodeList.length > 0) {
                    this.siteCodeList = this.siteCodeList.concat(data.siteCodeList);
                }
            });
        }
    }
}

export default LetterDistributionController;
