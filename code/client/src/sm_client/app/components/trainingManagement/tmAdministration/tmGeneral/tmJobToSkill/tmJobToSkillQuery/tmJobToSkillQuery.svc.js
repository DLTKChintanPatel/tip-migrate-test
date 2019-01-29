// LINT_TAG 954A630C12C94110319FAD39A50E70EA08886BA60B58951447D8D45C4105724E
'use strict';

class TmJobToSkillQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTmJobToSkillList(params) {
        return this.dataService.getTmJobCodeList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TmJobToSkillQueryService(dataService);
    }
}

TmJobToSkillQueryService.factory.$inject = ['dataService'];
export default TmJobToSkillQueryService;
