// LINT_TAG 13541211A5A3DF68C5B5E32AB69FC77687633C09135600E2549DA485A93AB92B
'use strict';

class CriteriaStatusListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CriteriaStatusListService(dataService);
    }
}

CriteriaStatusListService.factory.$inject = ['dataService'];
export default CriteriaStatusListService;
