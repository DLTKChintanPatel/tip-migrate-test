'use strict';
import $log from 'hlog';

class smSurveyResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmSurveyResults(smIdntificationData) {
        return this.dataService.saveSmSurveyResults(smIdntificationData).then(result => result.data);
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
