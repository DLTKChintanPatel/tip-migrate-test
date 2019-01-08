// LINT_TAG C99207978BC9BCB8FA2097399DB64238E52F9B0F2BE58740B77A8FC81313E727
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
