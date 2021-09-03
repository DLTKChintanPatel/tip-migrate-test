// LINT_TAG E76A46783637CBF978648A0756425317ECD1B7EBE279CA9B9489E98A51EC6FF5
'use strict';
import $log from 'hlog';
import ViewDpmResultsController from './viewDpmResults.controller';

class ViewDpmResultsStateController extends ViewDpmResultsController {
    constructor(dataService, viewdpmresultsdomain, viewdpmresultsservice, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super('viewDpmResults', dataService, viewdpmresultsdomain, viewdpmresultsservice, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ViewDpmResultsStateController;
