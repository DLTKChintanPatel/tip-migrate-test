// LINT_TAG 1672599019A28F62CC42CC5EA2F29C50C447AA82392AE903893430C17B77B3CC
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCommodityFindForm } from '../../../../common/commodityFindForm/commodityFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openDepartmentFindForm } from '../../../../common/departmentFindForm/departmentFindForm.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class caResponsePendingController extends caReportsController {
    constructor(caResponsePendingService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caResponsePending', dataService, careportsdomain, caResponsePendingService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.caResponsePendingService = caResponsePendingService;
        this.setupReport();
        this.activate();
    }

    activate() {
        this.caNumberMRUValues = this.dataService.getMRUList('caNumberMRU');
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.commodityCodeMRUValues = this.dataService.getMRUList('commodityCodeMRU');
        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.dataService.getMRUList('locationMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.customerNumberMRUValues = this.dataService.getMRUList('customerNumberMRU');
        this.contractMRUValues = this.dataService.getMRUList('contractMRU');
        this.factoryCodeMRUValues = this.dataService.getMRUList('factoryCodevMRU');
        this.assignedToMRUValues = this.dataService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.dataService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.dataService.getMRUList('programCodeMRU');
        this.workCenterMRUValues = this.dataService.getMRUList('workCenterMRU');
        this.caTypes = [];
        this.caResponsePendingService.getCaTypeCurrentList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.caTypes = data.caTypeList;
                    // this.record.caType = angular.copy(data.caTypeList);
                }
            });
    }

    // prepPramasForReport() {
    //     let params = {};
    //     params.
    // }

    triggerReport() {
        this.domain.downloadReportScope = this;
        angular.element('#downloadCommentsModel').modal('show');
    }

    downloadReport() {
        let params = this.prepParamsForReport();
        this.dataService.printCaResponsePending(params).then( result => {
            var contentDispositionHeader = result.headers('Content-Disposition');
            var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            var file = new Blob([ result.data ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
            this.domain.downloadReportScope = undefined;
            angular.element('#downloadCommentsModel').modal('hide');
        });
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'ca/pareto';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        if (this.addFieldsToDownloadForm(form)) {
            document.body.appendChild(form);

            return form;
        } else {
            return null;
        }
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();
        if (!params) {
            return false;
        }

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
        return true;
    }

    warningClickOk() {
        angular.element("#warningMessCaPareto").modal("hide");
    }

    updateMRUs() {
        if (this.record.caPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.dataService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.dataService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.dataService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.dataService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
        if (this.record.canumber) {
            this.dataService.addMRUEntry('caNumberMRU', this.record.canumber);
        }
        if (this.record.caCommodity) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.record.caCommodity);
        }
        if (this.record.caPo) {
            this.dataService.addMRUEntry('poNumberMRU', this.record.caPo);
        }
        if (this.record.caLocation) {
            this.dataService.addMRUEntry('locationMRU', this.record.caLocation);
        }
        if (this.record.customerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.caFactoryCode) {
            this.dataService.addMRUEntry('factoryCodevMRU', this.record.caFactoryCode);
        }
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
    }

    prepParamsForReport() {
        let status = [];
        for (let i = 0; i < this.record.caStatus.length; i++) {
            status.push(this.record.caStatus[i].value);
        }

        let types = [];
        if (this.record.caType) {
            for (let i = 0; i < this.record.caType.length; i++) {
                types.push(this.record.caType[i].type);
            }
        }
        if (types.length == 0) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_ATLEAST_ONE_CA_TYPE;
            angular.element("#warningMessCaPareto").modal("show");
            return;
        }
        let params = {};
        params.dateCreatedFrom = this.record.dateCreatedFrom;
        params.dateCreatedTo =  this.record.dateCreatedTo;
        params.caType = types;
        params.caStatus = status;
        params.isReportTypePDF = this.domain.reportType.value == "PDF";
        params.showSqlQuery = this.record.showSqlQuery;
        params.reportOptionResponse = this.record.reportOptionResponse == "T";
        params.correct = {
            "canumber":             this.record.caNumber != undefined ? this.record.caNumber : "",
            "caPn":                 this.record.caPn != undefined ? this.record.caPn : "",
            "caCommodity":          this.record.caCommodity != undefined ? this.record.caCommodity : "",
            "caLocation":           this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":            this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caDeptResp":           this.record.caDeptResp != undefined ? this.record.caDeptResp : "",
            "caRecNum":             this.record.caRecNum != undefined ? this.record.caRecNum : "",
            "caPo":                 this.record.caPo != undefined ? this.record.caPo : "",
            "caLn":                   this.record.caLn != undefined ? this.record.caLn : null,
            "caSupplier":           this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caFactoryCode":        this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "customerNumber":       this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "minPareto":            this.record.minPareto,
            "caContract":           this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":            this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":           this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":        this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "workCenter":           this.record.workCenter != undefined ? this.record.workCenter : "",
            // "reportOptionResponse": this.record.reportOptionResponse,
            // "groupBy":              this.record.groupBy,
            // "showBlank":            this.record.showBlank,
            //includeInactive: this.record.includeInactive,
            "businessUnit":         this.userData.businessUnit,
            "caSupPn":              this.record.supplierPartNumber,
            "caPnCost":            this.record.partStandardCost,
        };

        if (this.record.caLn != undefined && this.record.caLn != null) {
            params.caLn = this.record.caLn;
        }

        return params;
    }

    setupReport() {
        this.record = [];
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        //this.record.reportStyle = "R";
        this.record.reportOptionResponse = "Y";
        // this.record.groupBy = "partNumber";
        this.record.minPareto = 0;
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        this.record.reportOptionResponse = "T";
        //this.record.reportOption = "D";
        // this.record.showBlank = false;
        //this.record.includeInactive = "F";

        this.record.caStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].NEW_CA_MULTI_SELECT}}' },
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WFL', "text": '{{vm.vari[0].WFL_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' },
            { "value": 'CLS', "text": '{{vm.vari[0].CLS_MULTI_SELECT}}' },
            { "value": 'VD', "text": '{{vm.vari[0].VD_MULTI_SELECT}}' }
        ];
    }

    allOpenCaStatus() {
        this.record.caStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].NEW_CA_MULTI_SELECT}}' },
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WFL', "text": '{{vm.vari[0].WFL_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' }
        ];
    }

    clearCaStatus() {
        this.record.caStatus = [];
    }

    minQuantity() {
        if (!this.record.minPareto) {
            this.record.minPareto = 0;
        }
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element('#locationQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].locateCode) {
            this.record.caLocation = selectedRow[0].locateCode;
        }
    }

    openPartFind() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm() {
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].programCode) {
            this.record.caProgramcode = selectedRow[0].programCode;
        }
    }

    openFactoryFindForm() {
        angular.element('#factoryQuery').modal('show');
        openFactoryFindForm(this);
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].factoryCode) {
            this.record.caFactoryCode = selectedRow[0].factoryCode;
        }
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].project) {
            this.record.caProject = selectedRow[0].project;
        }
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].contract) {
            this.record.caContract = selectedRow[0].contract;
        }
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].commRefNum) {
            this.record.caCommodity = selectedRow[0].commRefNum;
        }
    }

    openReceiverFindForm() {
        angular.element('#receiverQuery').modal('show');
        openReceiverFindForm(this);
    }

    receiverFindFormGridClickOK(selectedRow) {
        angular.element('#receiverQuery').modal('hide');
        if (selectedRow && selectedRow.receiverNum) {
            this.record.caRecNum = selectedRow.receiverNum;
        }
    }

    openDepartmentFindForm() {
        angular.element('#departmentQuery').modal('show');
        openDepartmentFindForm(this);
    }

    departmentFindFormGridClickOK(selectedRow) {
        angular.element('#departmentQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].deptNumber) {
            this.record.caDeptResp = selectedRow[0].deptNumber;
        }
    }

    openPoNumberFindForm() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].poNumber) {
            this.record.caPo = selectedRow[0].poNumber;
        }
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        angular.element('#supplierQuery').modal('hide');
        if (selectedRow && selectedRow.supplierNumber) {
            this.record.caSupplier = selectedRow.supplierNumber;
        }
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].customer) {
            this.record.customerNumber = selectedRow[0].customer;
        }
    }

    openWorkCenterFindForm() {
        angular.element('#workCenterQuery').modal('show');
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(selectedRow) {
        angular.element('#workCenterQuery').modal('hide');
        if (selectedRow && selectedRow.workCenter) {
            this.record.workCenter = selectedRow.workCenter;
        }
    }

    openPersonApprovalGroupFindForm() {
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false);
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        angular.element('#findAssigneeModel').modal('hide');
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.record.caWhoResp = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.record.caWhoResp = selectedRow[0].loginId;
            }
        }
    }
}

export default caResponsePendingController;
