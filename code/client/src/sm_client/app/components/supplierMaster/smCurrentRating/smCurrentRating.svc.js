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
