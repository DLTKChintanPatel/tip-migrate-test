// LINT_TAG 6EEBD383279D1537CA5EB34BD43CBBD86D4DBC4D0824ED2218CE6D26606B2A67
'use strict';
import $log from 'hlog';

import CmReportsController from '../cmReports.controller';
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
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';

class CmTrackingReportController extends CmReportsController {
    constructor(dataService, $state, $q, $scope, cmReportsDomain, cmReportsService, cmTrackingReportService, messageDialogBoxService) {
        super('cmTrackingReport', dataService, $state, $q, $scope, cmReportsDomain, cmReportsService, messageDialogBoxService);

        let self = this;
        this.record = {};
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = cmReportsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.cmTrackingReportService = cmTrackingReportService;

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

        this.cmTypes = [];
        this.getCmTypes().done(() => {
            this.cmTypes = this.domain.activeCmTypes;
            this.record.cmType = angular.copy(this.cmTypes);
            this.includeExcludeInactiveCmTypes();
        });

        this.getCmChangeInfoForReport();
        this.cmStatuses = [
            { "value": 'NEW', "text": this.vari[0].APQ_NEW_MULTI_SELECT },
            { "value": 'WP', "text": this.vari[0].WP_MULTI_SELECT },
            { "value": 'WA', "text": this.vari[0].WA_MULTI_SELECT },
            { "value": 'WCL', "text": this.vari[0].WCL_MULTI_SELECT },
            { "value": 'CLS', "text": this.vari[0].CLS_MULTI_SELECT }
        ];
    }

    includeExcludeInactiveCmTypes() {
        if (this.record.includeInactive) {
            this.cmTypes = this.domain.allCmTypes;
            this.record.cmType = angular.copy(this.cmTypes);
        } else {
            this.cmTypes = this.domain.activeCmTypes;
            this.record.cmType = angular.copy(this.cmTypes);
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

        if (!this.record.cmType || this.record.cmType.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_APQ_TYPE_BEFORE_CONTINUING);
        }

        if (!this.record.cmStatus || this.record.cmStatus.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_APQ_STATUS_BEFORE_CONTINUING);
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
        downloadFileFromServer('PUT', 'cm/getCmTrackingReport', this.prepareParamsForReport());
    }

    prepareParamsForReport() {
        let status = [];
        let cmStatusLength = this.record.cmStatus ? this.record.cmStatus.length : 0;
        for (let i = 0; i < cmStatusLength; i++) {
            status.push(this.record.cmStatus[i].value);
        }

        let upperCaseFields = [
            "partBuyer", "planner", "partNumber", "modelNumber", "customer", "supplierNumber", "siteCode", "poNumber", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "cmDrawNum", "riskAssessmentLevel"
        ];

        let dateFields = [
            "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo"
        ];

        let params = {
            "cmStatusList": status,
            "cmTypeList":   this.record.cmType,
            "whoModified":  this.record.whoModified ? this.record.whoModified : null,
            "poLine":       this.record.poLine ? this.record.poLine : null,
            "groupBy":      this.record.groupBy,
            "businessUnit": this.userData.businessUnit,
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
            "cmType", "partBuyer", "planner", "partNumber", "modelNumber", "whoModified", "customer", "supplierNumber", "siteCode", "poNumber", "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "poLine", "riskAssessmentLevel", "cmDrawNum"
        ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });

        this.record.groupBy = "cmType";
        this.record.includeInactive = false;
        this.siteCodeList = [];

        this.setCmStatus();
        this.includeExcludeInactiveCmTypes();
    }

    setCmStatus() {
        this.record.cmStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].APQ_NEW_MULTI_SELECT}}' },
            { "value": 'WP', "text": '{{vm.vari[0].WP_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' },
        ];
    }

    clearCmStatus() {
        this.record.cmStatus = null;
    }

    getSiteCodeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplierNumber
        };
        this.cmTrackingReportService.getSupplierName(params).then(data => {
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

    getCmChangeInfoForReport() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        this.cmTrackingReportService.getCmChangeInfoForReport(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.changeClassificationList = data.changeClassificationList;
                this.changeDispositionList = data.changeDispositionList;
                this.changePriorityList = data.changePriorityList;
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

export default CmTrackingReportController;