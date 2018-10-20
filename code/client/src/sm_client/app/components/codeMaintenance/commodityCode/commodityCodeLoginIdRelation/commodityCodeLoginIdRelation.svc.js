// LINT_TAG 37BFB692AC89D3A40C81E10472EE107BF00B4E824CF4E2B57CF56BF549C66A30
'use strict';
import $log from 'hlog';

class CommodityCodeLoginIdRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationLoginIdRelationList(params){
        return this.dataService.getOperationLoginIdRelationList(params).then(result => result.data);
    }

    saveOrUpdateCommodityCodeData(params){
        return this.dataService.saveOrUpdateCommodityCodeData(params).then(result => result.data);
    }
    
    getLoginIdRelationGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationLoginId.loginId',
                caption: lang.DEFECT_CODE
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'loginIdDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationLoginId.businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new CommodityCodeLoginIdRelationService(dataService);
    }
}

CommodityCodeLoginIdRelationService.factory.$inject = ['dataService'];
export default CommodityCodeLoginIdRelationService;

			
