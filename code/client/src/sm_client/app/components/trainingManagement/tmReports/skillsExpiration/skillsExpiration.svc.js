// LINT_TAG 143AA89C2772F36CF2CAF968EB3328FD78482613C664150F35DA035ECB961345
'use strict';

class SkillsExpirationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SkillsExpirationService(dataService);
    }
}

SkillsExpirationService.factory.$inject = [ 'dataService' ];
export default SkillsExpirationService;
