// LINT_TAG 3B4109D91DDA3A51355FCE187DA43CB1B32D1065CA02130111B084CA0F9D3992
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