// LINT_TAG 5385A5F940F89F973CACE4DD97D4120E2B56D8E356BEB7957F610075B057DEC6
'use strict';

class tmSkillClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSkillClassificationQueryService( dataService );
    }
}

tmSkillClassificationQueryService.factory.$inject = [ 'dataService' ];
export default tmSkillClassificationQueryService;