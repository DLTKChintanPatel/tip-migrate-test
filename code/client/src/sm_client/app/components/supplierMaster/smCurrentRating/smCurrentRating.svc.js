// LINT_TAG 5BBB7497DF64829625F71A23776A28CC538B59B471BE7D372DF715BAB792A544
'use strict';
import $log from 'hlog';

class smCurrentRatingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCurrentRating(params) {
        return this.dataService.getCurrentRating(params).then(result => result.data);
    }

    saveSmGeneral(smRecord) {
        return this.dataService.saveSmRecord(smRecord).then(result => result.data);
    }

    static factory(dataService) {
        return new smCurrentRatingService(dataService);
    }
}

smCurrentRatingService.factory.$inject = [ 'dataService' ];
export default smCurrentRatingService;
