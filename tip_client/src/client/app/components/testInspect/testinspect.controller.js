'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../components.controller';

class TestInspectController extends ComponentController{

    constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.$stateParams = $stateParams;
        $log.info("TestInspect Constructor for[",name,"]");
        if(doSync) {
//            this.testInspect.addIpData(dataService.getUser().getUserData());
        }
    }
}

export default TestInspectController;
