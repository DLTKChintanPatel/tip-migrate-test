'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeOperationNotesController extends ShopFloorExecutionController {
    constructor(sfeOperationNotesService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeOperationNotes', dataService, shopfloorexecutiondomain, sfeOperationNotesService, $state, $stateParams, $q, $scope, $timeout, $location);
        
    }

}

export default SfeOperationNotesController;
