// LINT_TAG BC6EA892C0DF46359C4837AA5F6DC1617DCCA5AA2170E504816DE071D2ADF12C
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