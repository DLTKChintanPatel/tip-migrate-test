// LINT_TAG 6D52C259AD088883FA266967E7A353BF4AA9E9B2D3BEE057DF625DF8C4D08E83
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class QueryBuildService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new QueryBuildService(dataService);
    }
}

QueryBuildService.factory.$inject = [ 'dataService', 'purchasingDetail' ];
export default QueryBuildService;
