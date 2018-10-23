// LINT_TAG 302A1856D17C40131B115061DB207F87710039FB79D34B79F7B66D54548FDE4B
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

			
