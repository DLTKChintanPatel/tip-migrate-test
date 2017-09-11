'use strict';
import $log from 'hlog';

class smCurrentRatingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmCurrentRating(smIdntificationData) {
        return this.dataService.saveSmCurrentRating(smIdntificationData).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    static factory(dataService) {
        return new smCurrentRatingService(dataService);
    }
}

smCurrentRatingService.factory.$inject = ['dataService'];
export default smCurrentRatingService;
