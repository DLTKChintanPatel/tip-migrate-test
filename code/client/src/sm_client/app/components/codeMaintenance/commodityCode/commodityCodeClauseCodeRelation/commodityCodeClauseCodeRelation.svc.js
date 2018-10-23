// LINT_TAG C0135109186372904C81308A28440049701AF8C1FFF11ACC7710BF9949F05180
'use strict';
import $log from 'hlog';

class CommodityCodeClauseCodeRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new CommodityCodeClauseCodeRelationService(dataService);
    }
}

CommodityCodeClauseCodeRelationService.factory.$inject = ['dataService'];
export default CommodityCodeClauseCodeRelationService;

			
