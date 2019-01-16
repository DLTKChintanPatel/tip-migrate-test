// LINT_TAG D1460933FC30AAB0BE548D15FEFE53F89004630EBDABC1867981A82EC234888B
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