// LINT_TAG DADDEF4BF149A2899CC06EC700425E12BC3E1418F79D6330678FD696269D4371
'use strict';
import $log from 'hlog';

import RskReportsController from '../rskReports.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPoNumberFindForm } from '../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openModelNumberFindForm } from '../../../common/modelNumberFindForm/modelNumberFindForm.controller';
import { openPartCriticalityFindForm } from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';

class RskTrackingReportController extends RskReportsController {
    constructor(dataService, $state, $q, $scope, rskReportsDomain, rskReportsService, rskTrackingReportService, messageDialogBoxService) {
        super('rskTrackingReport', dataService, $state, $q, $scope, rskReportsDomain, rskReportsService, messageDialogBoxService);

        let self = this;
        this.record = {};
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = rskReportsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.rskTrackingReportService = rskTrackingReportService;

        this.activate();

        $scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    activate() {
        this.resetFields();

        this.rskTypes = [];
        this.getRskTypes().done(() => {
            this.rskTypes = this.domain.activeRskTypes;
            this.record.rskType = angular.copy(this.rskTypes);
            this.includeExcludeInactiveRskTypes();
        });

        this.getRiskAssessmentLevelList();

        this.rskStatuses = [
            { "value": 'NEW', "text": this.vari[0].RSK_NEW_MULTI_SELECT },
            { "value": 'WP', "text": this.vari[0].WP_MULTI_SELECT },
            { "value": 'WA', "text": this.vari[0].WA_MULTI_SELECT },
            { "value": 'WCL', "text": this.vari[0].WCL_MULTI_SELECT },
            { "value": 'CLS', "text": this.vari[0].CLS_MULTI_SELECT }
        ];
    }

    includeExcludeInactiveRskTypes() {
        if (this.record.includeInactive) {
            this.rskTypes = this.domain.allRskTypes;
            this.record.rskType = angular.copy(this.rskTypes);
        } else {
            this.rskTypes = this.domain.activeRskTypes;
            this.record.rskType = angular.copy(this.rskTypes);
        }
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.downloadReport();
        } else {
            this.warningMessage = res.messages.join("\n");
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result = {
            "success":  true,
            "messages": []
        };

        if (this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo) < 0) {
            result.success = false;
            result.messages.push(this.vari[0].ENTER_VALID_DATE_RANGE_FOR_DATE_CREATED_FIELD);
        }

        if (this.validateDates(this.record.dateDueFrom, this.record.dateDueTo) < 0) {
            result.success = false;
            result.messages.push(this.vari[0].ENTER_VALID_DATE_RANGE_FOR_DATE_DUE_FIELD);
        }

        if (!this.record.rskType || this.record.rskType.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_RSK_TYPE_BEFORE_CONTINUING);
        }

        if (!this.record.rskStatus || this.record.rskStatus.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_RSK_STATUS_BEFORE_CONTINUING);
        }

        return result;
    }

    validateDates(dateFrom, dateTo) {
        if (!dateFrom || !dateTo) {
            return 1;
        }
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
        const utc2 = Date.UTC(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    downloadReport() {
        var params = this.prepareParamsForReport();
        if (params) {
            this.dataService.printRskTrackingReport(params).then(result => {
                var contentDispositionHeader = result.headers('Content-Disposition');
                var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                var file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            });
        }
    }

    prepareParamsForReport() {
        let status = [];
        let rskStatusLength = this.record.rskStatus ? this.record.rskStatus.length : 0;
        for (let i = 0; i < rskStatusLength; i++) {
            status.push(this.record.rskStatus[i].value);
        }

        let upperCaseFields = [
            "partBuyer", "planner", "partNumber", "modelNumber", "customer", "supplierNumber", "siteCode", "poNumber", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "rskDrawNum", "riskAssessmentLevel"
        ];

        let dateFields = [
            "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo"
        ];

        let params = {
            "rskStatusList": status,
            "rskTypeList":   this.record.rskType,
            "whoModified":   this.record.whoModified ? this.record.whoModified : null,
            "poLine":        this.record.poLine ? this.record.poLine : null,
            "groupBy":       this.record.groupBy,
            "businessUnit":  this.userData.businessUnit,
        };

        upperCaseFields.forEach(fieldName => {
            params[fieldName] = this.record[fieldName] ? this.record[fieldName].toUpperCase() : null;
        });

        dateFields.forEach(fieldName => {
            params[fieldName] = this.record[fieldName] ? this.dateToFrmtDate(this.record[fieldName]) : null;
        });

        return params;
    }

    resetFields() {
        let nullableFields = [
            "rskType", "partBuyer", "planner", "partNumber", "modelNumber", "whoModified", "customer", "supplierNumber", "siteCode", "poNumber", "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "poLine", "riskAssessmentLevel", "rskDrawNum"
        ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });

        this.record.groupBy = "rskType";
        this.record.includeInactive = false;
        this.siteCodeList = [];

        this.setRskStatus();
        this.includeExcludeInactiveRskTypes();
    }

    setRskStatus() {
        this.record.rskStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].RSK_NEW_MULTI_SELECT}}' },
            { "value": 'WP', "text": '{{vm.vari[0].WP_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' },
        ];
    }

    clearRskStatus() {
        this.record.rskStatus = null;
    }

    getSiteCodeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplierNumber
        };
        this.rskTrackingReportService.getSupplierName(params).then(data => {
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            this.siteCodeList.sort();
            if (this.siteCodeList && this.siteCodeList.length > 0) {
                if (!this.isNullOrEmpty(this.record.siteCode) && this.siteCodeList.indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                } else if (this.isNullOrEmpty(this.record.siteCode)) {
                    this.record.siteCode = this.siteCodeList[0];
                }
            } else {
                this.record.siteCode = "";
            }
        });
    }

    getRiskAssessmentLevelList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        this.rskTrackingReportService.getRiskAssessmentLevelList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.riskAssessmentLevelList && data.riskAssessmentLevelList.length > 0) {
                    this.riskAssessmentLevelList = [ "" ];
                    data.riskAssessmentLevelList.forEach(element => {
                        this.riskAssessmentLevelList.push(element.riskAssessmentLevel);
                    });
                    this.record.riskAssessmentLevel = this.riskAssessmentLevelList[0];
                } else {
                    this.riskAssessmentLevelList = [];
                }
            }
        });
    }

    openPartFind() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
            this.record.partBuyer = rowData[0].partBuyer;
        }
    }

    openProgramFindForm() {
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.programCode = selectedRow[0].programCode;
        }
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.project = selectedRow[0].project;
            this.record.contract = selectedRow[0].contract;
        }
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.contract = selectedRow[0].contract;
        }
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.commRefNum = selectedRow[0].commRefNum;
        }
    }

    openPoNumberFindForm() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.poNumber = selectedRow[0].poNumber;
            this.record.poLine = selectedRow[0].poLine;
        }
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        angular.element('#supplierQuery').modal('hide');
        if (selectedRow) {
            this.record.supplierNumber = selectedRow.supplierNumber;
            this.record.siteCode = selectedRow.siteCode;
            this.getSiteCodeList();
        }
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.customer = selectedRow[0].customer;
        }
    }

    openLoginIdForm() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.record.whoModified = selectedRowsData[0].loginId;
        }
    }

    OpenModelNumberFindForm() {
        setTimeout(() => {
            angular.element('#modelNumberQuery').modal('show');
            openModelNumberFindForm(this);
        }, 0);
    }

    modelNumberFindFormGridClickOK(row) {
        angular.element('#modelNumberQuery').modal('hide');
        if (row) {
            this.record.modelNumber = row.modelNumber;
        }
    }

    openPartCriticalityForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.partCriticalityCode) {
            this.record.partCriticalityCode = selectedRow.partCriticalityCode;
        }
    }

    openProdGroupFindForm() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.productGroup = selectedRow[0].productGroup;
        }
    }
}

export default RskTrackingReportController;