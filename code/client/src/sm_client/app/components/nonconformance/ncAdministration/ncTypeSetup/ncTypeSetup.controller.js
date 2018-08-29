'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';

class ncTypeSetupController extends ComponentController{
    constructor(name, dataService, ncTypeSetupDomain, $state, $stateParams, $q, $scope) {
    super(name, dataService, $state, $q, $scope);

    this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default ncTypeSetupController;