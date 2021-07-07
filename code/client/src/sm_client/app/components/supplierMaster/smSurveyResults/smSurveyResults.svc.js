// LINT_TAG 408386161FADC38FBD03FEF5F858CF37B628E9F7313DDB52701BC760EDB5F85B
'use strict';
import $log from 'hlog';

class smSurveyResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmSurveyResults(smData) {
        return this.dataService.saveSurveyRecord(smData).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    findSurveyApprovalList(params) {
        return this.dataService.findSurveyApprovalList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new smSurveyResultsService(dataService);
    }
}

smSurveyResultsService.factory.$inject = [ 'dataService' ];
export default smSurveyResultsService;
