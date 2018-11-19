// LINT_TAG 6C8C265832EA8264A84F3F1495875A24E0FADD3C7F436730CC9774C93D2941ED
'use strict';

class keywordQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findKeyWord(params) {
        return this.dataService.findKeyWord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new keywordQueryService(dataService);
    }
}

keywordQueryService.factory.$inject = ['dataService'];
export default keywordQueryService;
