// LINT_TAG 5DE1BCE4DAD211108CAC4B6889D77409DAD64525CCF49144211D6C964949EE6A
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
