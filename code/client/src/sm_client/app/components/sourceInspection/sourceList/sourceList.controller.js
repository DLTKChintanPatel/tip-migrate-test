'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SourceListController extends SourceInspectionController {
    constructor(sourceListService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location) {
        super('sourceList', dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.sourceListService = sourceListService;
        this.sourceListGridContainer = 'sourceListGridContainer';
        //this.sourceListGridConfig = this.listGetGridConfig();
        this.sourceListgridCanEdit = this.gridCanEdit;
    }


}

export default SourceListController;
