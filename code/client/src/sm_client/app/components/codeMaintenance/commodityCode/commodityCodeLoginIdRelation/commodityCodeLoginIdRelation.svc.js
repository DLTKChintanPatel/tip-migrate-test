// LINT_TAG B979AB08D5E0BC8CB16D109039A24AC332EF652EA335DCD1B3B18A94AAE9FFAA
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

			
