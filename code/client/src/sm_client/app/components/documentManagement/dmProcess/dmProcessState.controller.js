// LINT_TAG DC20F71CC63ED5B7B9E5A51E57642F4B1F568842E142ADAB6BADA315EC51632A
'use strict';
import $log from 'hlog';
import dmProcessController from './dmProcess.controller';

class DmProcessStateController extends dmProcessController {
    constructor( dataService, dmprocessdomain, dmProcessService, $state, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http ) {
        super('dmProcess', dmProcessService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http);
        this.scope = $scope;
        this.activate();

        let self = this;
        $scope.$on('PROCESS_DM', function (event, data) {
            self.processDm();
        });
    }
    activate() {
        super.activate();
    }
}

export default DmProcessStateController;