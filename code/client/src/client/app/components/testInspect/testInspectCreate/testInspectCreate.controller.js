'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TestInspectController from '../testinspect.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class TestInspectCreateController extends TestInspectController{
    constructor(testCreateService, dataService, $state, $stateParams, $q, $scope) {
        super('testinspectcreate', dataService, $state, $stateParams, $q, true, $scope);
        this.service = testCreateService;
        this.isRetest = false;
        this.inpsectImage = TRANSPARENT_IMAGE;
        this.recordIsViewOnly = false;
        this.showFailureBox = true;
        this.isSingle = true;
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
    okButtonClick() {
        $log.info("okButtonClick");
    }  
    CreateNCButtonClick() {
        $log.info("CreateNCButtonClick");
    } 
    resultToggle(selected) {
        $log.info("resultToggle::selected", selected);
    }  
    defectToggle(selected) {
        this.isSingle = selected;
        $log.info("defectToggle::selected", selected);
    }  
}

export default TestInspectCreateController;