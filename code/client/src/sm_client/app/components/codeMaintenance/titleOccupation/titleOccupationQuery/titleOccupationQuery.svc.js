// LINT_TAG C84215D5ADE90F37E33093829C3F59CC62E9859E67CFD9C86A9B4B061211AFBB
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
