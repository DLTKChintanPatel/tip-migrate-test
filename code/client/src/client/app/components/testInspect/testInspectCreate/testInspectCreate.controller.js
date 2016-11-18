'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TestInspectController from '../testinspect.controller';

class TestInspectCreateController extends TestInspectController{
    constructor(testCreateService, dataService, $state, $stateParams, $q, $scope) {
        super('testinspectcreate', dataService, $state, $stateParams, $q, true, $scope);
        this.service = testInspectListService;
       
        this.activate();
	}

    activate(){
        super.activate();
    }

    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    serialNumbersClick() {
        $log.info("serialNumbersClick");
    }   
    traceableConfigurationClick() {
        $log.info("traceableConfigurationClick");
    }  
    resultToggle(selected) {
        $log.info("resultToggle::selected", selected);
    }  
    defectToggle(selected) {
        $log.info("defectToggle::selected", selected);
    }  
}

export default TestInspectCreateController;