// LINT_TAG F8C3C0404109B441D919F3A0C3D6BFA3FDE3E791CF38062BF73C90C3BF36A3DD
'use strict';
import $log from 'hlog';

class CommodityCodeLoginIdRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    listCommodityCodeLoginIdRelations(params){
        return this.dataService.listCommodityCodeLoginIdRelations(params).then(result => result.data);
    }

    saveUpdateCommodityCodeLoginIdRelation(params){
        return this.dataService.saveUpdateCommodityCodeLoginIdRelation(params).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }
    
    getCommodityCodeLoginIdRelationGridColumns(lang) {
        let columns = [
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'loginID',
                caption: lang.LOGIN_ID
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'firstName',
                caption: lang.FIRST_NAME
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'lastName',
                caption: lang.LAST_NAME
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'phoneNumber',
                caption: lang.TELEPHONE_NUMBER
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'departmentNumber',
                caption: lang.DEPARTMENT_NUMBER,
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'title',
                caption: lang.TITLE_OCCUPATION
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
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

			
