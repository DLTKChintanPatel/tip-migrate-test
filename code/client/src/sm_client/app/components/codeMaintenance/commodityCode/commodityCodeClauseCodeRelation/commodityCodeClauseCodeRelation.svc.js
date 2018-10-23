// LINT_TAG 7896F3F37135A87538E4775757C60AF35E12E2539B7A16F4BB3AED6E16970139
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

			
