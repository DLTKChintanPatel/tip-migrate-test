// LINT_TAG 75D60F8CE7E28F5FC1D1B2B2BE962BD51A73823CF891ABF965E1E5154FD7856F
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openCopyMultiNcForm } from '../../../common/copyMultiNcForm/copyMultiNcForm.controller';

class dmListController extends documentManagementController {
    constructor(dmListService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain, $window) {
        super('dmList', dataService, documentManagementdomain, dmListService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);

       
        let self = this;
        $scope.$on('tip:logout', () => {
         
        });

        //this.loadNcListGrid();
    }

   
}

export default dmListController;