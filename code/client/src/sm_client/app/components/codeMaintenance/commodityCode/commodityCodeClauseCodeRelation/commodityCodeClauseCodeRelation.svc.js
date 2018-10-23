// LINT_TAG 1092735AD0A71819CAFDD20D88C0DAEF24B0BBA39A833A37BC163A46648D54AB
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

			
