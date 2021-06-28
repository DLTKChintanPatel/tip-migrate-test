// LINT_TAG B98A5D030B0ADAFA60F2FC8CEEAB88E5527E3FF4416D46B3BB4A26054D64197E
'use strict';
import $log from 'hlog';
import LetterDistributionController from '../letterDistribution.controller';
import GridController from '../../../grid/grid.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';

class LetterDistributionFormViewController extends LetterDistributionController {
    constructor(letterDistributionFormViewService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, restService, letterDistributionService, messageDialogBoxService) {
        super('letterdistributionformview', letterDistributionService, dataService, $state, letterDistributionDomain,  $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.restService = restService;
        this.domain = letterDistributionDomain;
        this.dataService = dataService;
        this.letterDistributionFormViewService = letterDistributionFormViewService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.timeout = $timeout;
        this.$scope = $scope;

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.defaultNewRecord();
            this.changeRecordTo(this.record);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.updateSiteCode();
        }

        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.rStatus != 'A') {
            this.domain.readOnly = true;
        }

        $scope.$on('UPDATE_LANG', (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        });

        $scope.$on('LETTER_DISTRIBUTION_RECORD_CHANGED', (event, arg) => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.updateSiteCode();
        });

        $scope.$on('CANCEL_LETTER_DISTRIBUTION_CHANGES', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_LETTER_DISTRIBUTION_RECORD', (event, arg) => {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.defaultNewRecord();
            this.changeRecordTo(this.record);
        } );

        $scope.$on('DELETE_LETTER_DISTRIBUTION_RECORD', (event, arg) => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_LETTER_DISTRIBUTION_CHANGES', (event) => {
            this.saveData();
        });
    }

    isScreenActive() {
        return ((this.record && this.record.businessUnit == this.userData.businessUnit) || this.domain.newRecord);
    }

    changeRecordTo(record) {
        this.record = angular.copy(record);
        this.handleRecordDropdowns(this.record);
    }

    valueChanged() {
        this.recordIsEdited();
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
        if (this.record.year == null) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid year.";
        } else {
            if (this.record.year.toString().length < 4) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "Please enter a 4 digit year.";
            } else {
                var currDate = new Date();
                if (this.record.year > currDate.getFullYear()) {
                    isValid = isValid ? false : isValid;
                    this.warningMessage = "The year cannot be greater than the current year.";
                }
            }
        }
        return isValid;
    }

    monthValidation() {
        let isValid = true;
        if (!this.record.month) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid month.";
        } else {
            var currDate = new Date();
            if (this.record.year == currDate.getFullYear() && this.record.month > (currDate.getMonth() + 1)) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "The month and year combination cannot be greater than the current month and year.";
            }
        }
        return isValid;
    }

    sendRequestForReport() {
        let params = this.prepParamsForReport(this.record);

        return this.letterDistributionFormViewService.sendReport(params)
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
        let params = this.prepParamsForReport();

        this.dataService.getSupplierAddressForReport( params ).then( result =>{
            if (result && result.data && result.data.supplierAddressList) {
                if (this.validateRequestData()) {
                    downloadFileFromServer('POST', 'SupplierPerformance/getLetterDistribution', this.prepParamsForReport());
                }
                return;
            } else {
                let preventionMsg = this.getVariMessage("NO_ADDRESS_HAS_BEEN_SELECTED_FOR_SUPPLIER");
                preventionMsg = preventionMsg.replace("%1%", this.record.supplier);
                this.messageDialogBoxService.show(preventionMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.restService.getUrl();
    //     var url = this.API_BASE_URL + 'SupplierPerformance/getLetterDistribution';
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
    //         if (params[key] != null) {
    //             let value = params[key];
    //             let hiddenField = document.createElement("input");
    //             hiddenField.setAttribute("type", "hidden");
    //             hiddenField.setAttribute("name", key);
    //             hiddenField.setAttribute("value", value);
    //             form.appendChild(hiddenField);
    //         }
    //     });
    // }

    defaultNewRecord() {
        this.siteCodeList = [ '<ALL>' ];
        this.record = {};
        this.record.destributionName = "";
        this.record.distributionDesc = "";
        this.businessUnit = "";

        this.record.month = (new Date()).getMonth() == 0 ?
            ((new Date()).getMonth() + 1).toString()
            : ((new Date()).getMonth()).toString();
        this.record.year = new Date().getFullYear();
        this.record.limitRating = "F";
        this.record.includeMonth = "F";
        this.record.useSupplier = "F";
        this.record.setupType = this.domain && this.domain.letterSetupTypeList && this.domain.letterSetupTypeList.length > 0
            ? this.domain.letterSetupTypeList[0]
            : "";
        this.record.siteCode = '<ALL>';
        // this.record.includeGraphic = "T";
        this.record.reportOption = "supplier";
        this.record.automateDistribution = "F";
        this.record.revisedBy = this.userData.loginId;
        this.record.dateRevised = "";

        this.record.supplier = "";
        this.record.supplierType = "";
        this.record.printGroup = "";
        this.record.mrpStatus = "";
        this.record.srCategory = "";

        this.record.qualOneMonth = "";
        this.record.delOneMonth = "";
        this.record.overallOneMonth = "";
        this.record.qualThreeMonth = "";
        this.record.delThreeMonth = "";
        this.record.overallThreeMonth = "";
        this.record.qualSixMonth = "";
        this.record.delSixMonth = "";
        this.record.overallSixMonth = "";
        this.record.qualTwelveMonth = "";
        this.record.delTwelveMonth = "";
        this.record.overallTwelveMonth = "";
    }

    prepParamsForReport() {
        let params = {};
        params.month = this.record.month;
        params.year = this.record.year;
        params.limitRating = this.record.limitRating;
        params.includeMonth = this.record.includeMonth;
        params.useSupplier = this.record.useSupplier;
        params.setupType = this.record.setupType && this.record.setupType.configName ? this.record.setupType.configName : "";
        // params.includeGraphic = this.record.includeGraphic;
        params.reportOption = this.record.reportOption;
        params.automateDistribution = this.record.automateDistribution;

        params.supplier = this.record.supplier;
        params.siteCode = this.record.siteCode;
        params.useAllSiteCodes = this.record.siteCode == '<ALL>' ? "T" : "F";
        params.businessUnit = this.userData.businessUnit;
        params.supplierType = this.record.supplierType && this.record.supplierType.vendorType && this.record.supplierType.vendorType.trim() !== "" ? this.record.supplierType.vendorType : "";
        params.printGroup = this.record.printGroup;
        params.mrpStatus = this.record.mrpStatus && this.record.mrpStatus.trim() !== "" ? this.record.mrpStatus : "";
        params.srCategory = (this.record.srCategory && (this.record.srCategory.constructor === Object && !jQuery.isEmptyObject(this.record.srCategory))) ? this.record.srCategory.srCategory : "";

        params.qualOneMonth = isNaN(parseInt(this.record.qualOneMonth)) ? this.record.qualOneMonth : '=' + this.record.qualOneMonth;
        params.delOneMonth = isNaN(parseInt(this.record.delOneMonth)) ? this.record.delOneMonth : '=' + this.record.delOneMonth;
        params.overallOneMonth = isNaN(parseInt(this.record.overallOneMonth)) ? this.record.overallOneMonth : '=' + this.record.overallOneMonth;
        params.qualThreeMonth = isNaN(parseInt(this.record.qualThreeMonth)) ? this.record.qualThreeMonth : '=' + this.record.qualThreeMonth;
        params.delThreeMonth = isNaN(parseInt(this.record.delThreeMonth)) ? this.record.delThreeMonth : '=' + this.record.delThreeMonth;
        params.overallThreeMonth = isNaN(parseInt(this.record.overallThreeMonth)) ? this.record.overallThreeMonth : '=' + this.record.overallThreeMonth;
        params.qualSixMonth = isNaN(parseInt(this.record.qualSixMonth)) ? this.record.qualSixMonth : '=' + this.record.qualSixMonth;
        params.delSixMonth = isNaN(parseInt(this.record.delSixMonth)) ? this.record.delSixMonth : '=' + this.record.delSixMonth;
        params.overallSixMonth = isNaN(parseInt(this.record.overallSixMonth)) ? this.record.overallSixMonth : '=' + this.record.overallSixMonth;
        params.qualTwelveMonth = isNaN(parseInt(this.record.qualTwelveMonth)) ? this.record.qualTwelveMonth : '=' + this.record.qualTwelveMonth;
        params.delTwelveMonth = isNaN(parseInt(this.record.delTwelveMonth)) ? this.record.delTwelveMonth : '=' + this.record.delTwelveMonth;
        params.overallTwelveMonth = isNaN(parseInt(this.record.overallTwelveMonth)) ? this.record.overallTwelveMonth : '=' + this.record.overallTwelveMonth;

        return params;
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
        this.record.supplier = supplierRowData.supplierNumber;
        this.updateSiteCode();
        this.valueChanged();
    }

    validateSupplierAndGetSiteCodes() {
        $log.info("validateSupplierAndGetSiteCodes");
    }

    updateSiteCode() {
        this.siteCodeList = [ '<ALL>' ];
        if (this.record && this.record.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.supplier
            };
            this.letterDistributionFormViewService.getSupplierSites(params).then(data=>{
                if (data.siteCodeList && data.siteCodeList.length > 0) {
                    this.siteCodeList = this.siteCodeList.concat(data.siteCodeList);
                }
            });
        }
    }

    saveData() {
        if ( this.validationCheck() ) {
            return;
        }
        let letterDistributionRecord = this.prepParamsForReport();

        let params = {
            "srLetterDistributionRecord": {
                ...letterDistributionRecord,
                "businessUnit":           this.userData.businessUnit,
                "distributionName":       this.record.distributionName,
                "distributionDesc":       this.record.distributionDesc,
                "rStatus":                this.domain.newRecord ? "A" : this.record.rStatus,
                "srLetterDistributionPk": this.domain.newRecord ? 0 : this.record.srLetterDistributionPk
            },
            "isNew": this.domain.newRecord
        };

        this.letterDistributionFormViewService.saveOrUpdateSrLetterDistribution(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK && this.duplicateRecordMessage(message)) {
                        $("#distributionName").focus();
                    }
                });
            } else if (data.srLetterDistributionRecord) {
                if (!params.isNew) {
                    let srLetterDistributionRecord = angular.copy(data.srLetterDistributionRecord);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));

                    if (index != -1) {
                        this.domain.originalGridData[index] = srLetterDistributionRecord;
                    }
                    if (angular.equals(this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex] = srLetterDistributionRecord;
                    }

                    this.domain.currentSelectedRecord = srLetterDistributionRecord;
                    this.record = srLetterDistributionRecord;
                    this.record = this.handleRecordDropdowns(this.record);
                } else {
                    this.record = data.srLetterDistributionRecord;
                    this.domain.currentLetterDistributionGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentLetterDistributionGridResults.length - 1;
                    this.record = this.handleRecordDropdowns(this.record);
                }
                this.clearDomainFlags();
            }
        });
    }

    duplicateRecordMessage(message) {
        return message == 'DUPLICATE_DISTRIBUTION_LETTER_EXISTS' || message == 'DEACTIVE_DISTRIBUTION_LETTER_EXIST';
    }

    validationCheck() {
        if ( !this.record.distributionName ) {
            let warningMessage = this.vari[0].ENTER_DISTRIBUTION_NAME;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if (this.domain && (!this.domain.letterSetupTypeList || this.domain.letterSetupTypeList.length == 0)) {
            let warningMessage = this.vari[0].MISSING_LETTER_SETUP_TYPE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    handleRecordDropdowns(record) {
        if (record) {
            if (!(record.setupType && record.setupType.configName)) {
                record.setupType = this.handleSetupTypeDropdown(record.setupType);
            }
            if (!(record.supplierType && record.supplierType.vendorType)) {
                record.supplierType = this.handleSupplierTypeDropdown(record.supplierType);
            }
            if (!(record.srCategory && record.srCategory.srCategory)) {
                record.srCategory = this.handleSrCategoryDropdown(record.srCategory);
            }
        }
        return record;
    }

    handleSetupTypeDropdown(configName) {
        let setupType = this.domain.letterSetupTypeList.find(letterSetupType => {
            return letterSetupType.configName == configName;
        }) || {};

        return setupType;
    }

    handleSupplierTypeDropdown(supplierType) {
        let supplierTypeItem = this.domain.supplierTypeList.find(supplierTypeObj => {
            return supplierTypeObj.vendorType == supplierType;
        }) || {};

        return supplierTypeItem;
    }

    handleSrCategoryDropdown(srCategory) {
        let srCategoryItem = this.domain.srCategoryList.find(srCategoryObj => {
            return srCategoryObj.srCategory == srCategory;
        }) || {};

        return srCategoryItem;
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

    onAutomateDistributionChange() {
        this.recordIsEdited();
        if (this.record.automateDistribution == 'T') {
            this.record.year = '';
            this.record.month = '';
            this.record.supplier = '';
            this.record.siteCode = '';
        }
    }
}

export default LetterDistributionFormViewController;
