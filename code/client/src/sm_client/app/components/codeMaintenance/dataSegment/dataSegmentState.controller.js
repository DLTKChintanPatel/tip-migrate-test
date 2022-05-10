// LINT_TAG 3FA3C5FBF4A73C6FE953A00675A00CD4C295262BF83BD0A2BCA876FBA1CFCEA2
'use strict';
import $log from 'hlog';
import DataSegmentController from './dataSegment.controller';

class DataSegmentStateController extends DataSegmentController {
    constructor(dataService, datasegmentdomain, datasegmentservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('datasegment', dataService, datasegmentdomain, datasegmentservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default DataSegmentStateController;