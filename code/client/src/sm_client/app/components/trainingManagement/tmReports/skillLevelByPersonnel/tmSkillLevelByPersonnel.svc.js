// LINT_TAG 90A3D6EB4203A06CA29EFD8665610D561C64F5B3CE163182087D903D1910AA55
'use strict';

class TmSkillLevelByPersonnelService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new TmSkillLevelByPersonnelService(dataService);
    }
}

TmSkillLevelByPersonnelService.factory.$inject = [ 'dataService' ];
export default TmSkillLevelByPersonnelService;
