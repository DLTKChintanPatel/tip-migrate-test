// LINT_TAG A1807B98E0324E7823B816139BB93615B548FD0BAB469F9324E178BBE58014B
'use strict';
import $log from 'hlog';
import ViewAllocationsController from './viewAllocations.controller';

class ViewAllocationsStateController extends ViewAllocationsController{
      constructor(dataService, viewAllocationsDomain, viewAllocationsService, $state, $stateParams, $q, $scope, $timeout){
        super('viewallocations', dataService, viewAllocationsDomain, viewAllocationsService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ViewAllocationsStateController;