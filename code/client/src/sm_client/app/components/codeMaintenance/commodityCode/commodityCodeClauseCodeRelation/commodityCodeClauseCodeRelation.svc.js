// LINT_TAG E67BD97690FEB02CF85130018BA69BFA85C6BAEE2852F046A04D9B71DCF251B4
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

			
