'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SourceIdentificationController extends SourceInspectionController {
    constructor(sourceIdentificationService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location) {
        super('sourceIdentification', dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.sourceIdentificationService = sourceIdentificationService;
        this.sourceIdentificationGridContainer = 'sourceIdentificationGridContainer';
        //this.sourceIdentificationGridConfig = this.listGetGridConfig();
        this.sourceIdentificationgridCanEdit = this.gridCanEdit;
    }


}

export default SourceIdentificationController;
