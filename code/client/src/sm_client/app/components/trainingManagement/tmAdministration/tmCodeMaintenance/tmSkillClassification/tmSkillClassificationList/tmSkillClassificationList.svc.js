// LINT_TAG 1E488462CECAF799E7E40382DCA3F650F2B90839EA366D60C1F8F1F71F3BD1A4
'use strict';

class tmSkillClassificationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSkillClassificationListService( dataService );
    }
}

tmSkillClassificationListService.factory.$inject = [ 'dataService' ];
export default tmSkillClassificationListService;