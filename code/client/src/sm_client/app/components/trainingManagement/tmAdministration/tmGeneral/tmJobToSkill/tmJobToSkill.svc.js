// LINT_TAG F0CA23CE98832DCD0120187908E9189B53554CCF2CA69D99863E9D43C6780399
'use strict';

class TmJobToSkillService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new TmJobToSkillService(dataService);
    }
}

TmJobToSkillService.factory.$inject = ['dataService'];
export default TmJobToSkillService;
