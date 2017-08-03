'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SourceResultsController extends SourceInspectionController {
    constructor(sourceResultsService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location) {
        super('sourceResults', dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.sourceResultsService = sourceResultsService;
        this.sourceResultsGridContainer = 'sourceResultsGridContainer';
        //this.sourceResultsGridConfig = this.listGetGridConfig();
        this.ssourceResultsgridCanEdit = this.gridCanEdit;
    }


}

export default SourceResultsController;
