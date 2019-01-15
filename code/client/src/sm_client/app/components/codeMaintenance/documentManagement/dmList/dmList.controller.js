// LINT_TAG ABFAC689CF3E414170861E5E4C509E66198E5D4F0C7F868F7502D5FA976B3949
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