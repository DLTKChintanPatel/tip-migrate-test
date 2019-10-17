// LINT_TAG 76FA71E081EC7F3D7DB6765E965C9A99C2A6DBBBD662349CC51E3F101D48CF29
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