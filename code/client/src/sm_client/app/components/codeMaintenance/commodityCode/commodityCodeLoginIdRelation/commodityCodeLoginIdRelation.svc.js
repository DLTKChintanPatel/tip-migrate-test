// LINT_TAG D751756F3843E055370FE4F27BE00521646EDC0553B008DA346D5995843B99A
'use strict';
import $log from 'hlog';

class CommodityCodeLoginIdRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new CommodityCodeLoginIdRelationService(dataService);
    }
}

CommodityCodeLoginIdRelationService.factory.$inject = ['dataService'];
export default CommodityCodeLoginIdRelationService;

			
