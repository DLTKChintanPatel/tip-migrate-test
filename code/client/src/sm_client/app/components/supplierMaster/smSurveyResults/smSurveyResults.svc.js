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

    static factory(dataService) {
        return new smSurveyResultsService(dataService);
    }
}

smSurveyResultsService.factory.$inject = ['dataService'];
export default smSurveyResultsService;
