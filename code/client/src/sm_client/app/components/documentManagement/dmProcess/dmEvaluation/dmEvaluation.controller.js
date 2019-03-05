// LINT_TAG 72C73763F1AA0F45DBBCE124A0A295CC565EF0FE573B403947A029DB2379EC90
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class DmEvaluationController extends dmProcessController {
    constructor(dmEvaluationService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain, $window) {
        super('dmEvaluation', dmEvaluationService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout);

        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmEvaluationService = dmEvaluationService;
        this.disObsoleteBtn(false);
        this.vari = this.dataService.returnLanguage();
        //this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.timeout = $timeout;
        //this.name = name;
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