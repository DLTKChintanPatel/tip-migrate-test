// LINT_TAG 91A59D392368DBBDC5905547FEB65E1BDC371B68EDA1777D5AA6936965908F4F
'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openSurveyApprovalFindForm } from '../../../common/surveyApprovalFindForm/surveyApprovalFindForm.controller';

class VmrQueryBuildController extends ViewMonthlyResultsController {
    constructor(vmrQueryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(vmrQueryBuildService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.vmrQueryBuildService = vmrQueryBuildService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.isParentSupplier = false;
        let self = this;

        this.supplierCategoryList = [];
        this.supplierTypeList = [];
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        if ( !this.userCanEdit ) {
            this.vmrQueryBuildService.getDefaultResultsData(this.dataService.getUser().getUserData().suppliers);
        }

        this.getSetupData();
    }

    getSetupData() {
        let params = this.getParamBase();

        this.getSupplierCategoryList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.supplierCategoryList = data.srCategoryList;
                $log.info('RESULTS: ', this.supplierCategoryList);
                this.supplierCategoryList.sort((a, b) => (a.srCategory > b.srCategory) ? 1 : -1);
            });

        this.getSupplierTypeList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.supplierTypeList = data.srVendorTypeList;
                $log.info('RESULTS: ', this.supplierTypeList);
                this.supplierTypeList.sort((a, b) => (a.vendorType > b.vendorType) ? 1 : -1);
            });
    }

    getSupplierCategoryList(params) {
        return this.dataService.getSupplierList(params).then(result => result.data);
    }

    getSupplierTypeList(params) {
        return this.dataService.getSupplierType(params).then(result => result.data);
    }

    getQueryData() {
        this.vmrQueryBuildService.getMonthlyResultsData();
        //if (this.vmrQueryBuildService.supplier == null || this.vmrQueryBuildService.supplier == null || this.vmrQueryBuildService.supplier == "" ) {
        //    this.warningMessage = this.vari[0].ENTER_SUPPLIER;
        //    angular.element('#vmrWarningMess').modal('show');
        //} else {
        //    this.vmrQueryBuildService.getMonthlyResultsData();
        //}
        // angular.element('#tabSupplierGridView').trigger('click');
    }

    clearFields() {
        this.vmrQueryBuildService.resetMonthlyResultsDataFilters();
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber
        };
    }

    openVMRSupplierFindForm(isParentSupplier) {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
        this.isParentSupplier = isParentSupplier;
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            if (!this.isParentSupplier) {
                this.vmrQueryBuildService.supplier = selectedRow.supplierNumber;
            } else {
                this.vmrQueryBuildService.parentSupplierId = selectedRow.supplierNumber;
            }
        }
        angular.element('#supplierQuery').modal('hide');
    }

    openSurveyApprovalFind() {
        angular.element("#surveyApprovalQuery").modal("show");
        openSurveyApprovalFindForm(this);
    }

    surveyApprovalFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.vmrQueryBuildService.surveyApprovalClass = selectedRow.appClass;
        }
        angular.element('#surveyApprovalQuery').modal('hide');
    }
}

export default VmrQueryBuildController;
