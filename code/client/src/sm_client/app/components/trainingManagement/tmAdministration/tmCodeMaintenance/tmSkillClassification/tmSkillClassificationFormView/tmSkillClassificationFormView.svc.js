// LINT_TAG 9794E3B5D54DC477D8AEB76D9A6BC3FF4392F95406F4D5AF4250B19604E0C3B7
'use strict';

class tmSkillClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSkillClassificationFormViewService( dataService );
    }
}

tmSkillClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default tmSkillClassificationFormViewService;
