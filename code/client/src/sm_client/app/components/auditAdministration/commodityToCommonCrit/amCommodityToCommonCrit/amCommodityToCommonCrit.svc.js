'use strict';
import $log from 'hlog';

class AmCommodityToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityToCommonCritListGridColumns(){
        let columns = [
            {
                alignment: 'center',
                dataField: 'critCode',
                caption: 'Common Criteria Code'
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: 'Display Order',
                sortOrder: 'asc',
                visible: false
            }, 
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: 'Originating Business Unit'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns

    }

    getCommonCritListGridColumns(){
        let columns = [
            {
                alignment: 'center',
                dataField: 'critCode',
                caption: 'Common Criteria Code'
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'passFailRequired',
                caption: 'Pass or Fail Required'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns

    }

    saveCommodityToCommonCritData(request){
        return this.dataService.saveCommodityToCommonCritData(request).then(result => result.data);
    }

    findCommonCritForAudit(request){
        return this.dataService.findCommonCritForAudit(request).then(result => result.data);
    }

    getCommodityToCommonCriteriaList(request){
        return this.dataService.getCommodityToCommonCriteriaList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new AmCommodityToCommonCritService(dataService);
    }
}

AmCommodityToCommonCritService.factory.$inject = ['dataService'];
export default AmCommodityToCommonCritService;

			
