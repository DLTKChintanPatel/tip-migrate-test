// LINT_TAG B1F7B32D5ED80CA964308944DEF81DE7013B5FF1A7C55928A3FABFA611B0F7B2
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

			
