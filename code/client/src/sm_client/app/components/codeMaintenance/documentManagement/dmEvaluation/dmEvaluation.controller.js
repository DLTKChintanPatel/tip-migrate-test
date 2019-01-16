// LINT_TAG 3F6F910C4D398ECDF597D42616DC04D98849A28522D0DA85B1F5F8DEC29D891D
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
//import { openCopyMultiNcForm } from '../../../common/copyMultiNcForm/copyMultiNcForm.controller';

class DmEvaluationController extends documentManagementController {
    constructor(dmEvaluationService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain, $window) {
        super('dmEvaluation', dataService, documentManagementdomain, dmEvaluationService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);

        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmEvaluationService = dmEvaluationService;
        this.vari = this.dataService.returnLanguage();
        //this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.timeout = $timeout;
        this.name = name;
        this.fromState = $stateParams.fromState;
        //this.dmListService = dmListService;
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null ? true : false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.pivotGridConfig = null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        
        this.$compile = $compile;
        this.win = $window;
        this.additionalColumns = [];
    }    
}

export default DmEvaluationController;