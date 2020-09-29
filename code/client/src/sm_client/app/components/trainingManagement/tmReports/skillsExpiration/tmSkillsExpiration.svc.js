// LINT_TAG 143AA89C2772F36CF2CAF968EB3328FD78482613C664150F35DA035ECB961345
'use strict';

class TmSkillsExpirationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new TmSkillsExpirationService(dataService);
    }
}

TmSkillsExpirationService.factory.$inject = [ 'dataService' ];
export default TmSkillsExpirationService;
