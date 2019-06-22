// LINT_TAG 8E044A0E9CCB4FA663501700F8A30B6F63A8D42624164743BA892C26CC2102D4
'use strict';
import $log from 'hlog';

class TitleOccupationQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTitleOccupationQueryResult(params) {
        return this.dataService.getTitleOccupationQueryResult(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TitleOccupationQueryService(dataService);
    }
}

TitleOccupationQueryService.factory.$inject = ['dataService'];
export default TitleOccupationQueryService;
