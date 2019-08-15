// LINT_TAG 22703B9DDF7177710928F7942CBA77AAF8BD304625020D0DAAFED53D21728CD8
'use strict';
import $log from 'hlog';
import DMTypeController from './dmtype.controller';

//Place any required functionality for dmtype state in DMTypeController, not here.
class DMTypeStateController extends DMTypeController {
    constructor(dataService, dmtypedomain, dmtypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmtype', dataService, dmtypedomain, dmtypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default DMTypeStateController;