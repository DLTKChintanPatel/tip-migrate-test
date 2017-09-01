'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class BidCalculatorService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierCategoryListData(params) {
        return this.dataService.getSupplierList(params).then(result => result.data);
    }

    getGridColumns(){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'srCategory',
                caption: 'Code'
            }, 
            {
                alignment: 'center',
                dataField: 'srCategoryDesc',
                caption: 'Supplier'
            }, 
            {
                alignment: 'center',
                dataField: 'srCategoryRev',
                caption: 'Site Code'
            }, 
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: 'Part #'
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: 'Certified'
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: 'Rating Type'
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: 'Rating'
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: 'Cost Factor'
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: 'Bid Price'
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: 'Relative Cost'
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: 'Adjusted Cost'
            }
        ];
        return columns;
    }

    getSrCategoryData(params){
        return this.dataService.getSrCategoryData(params).then(result => result.data);
    }

    saveSrCategory(params){
        return this.dataService.saveSrCategory(params).then(result => result.data);
    }

    deleteSrCategory(params) {
        return this.dataService.deleteSrCategory(params).then(result => result.data);
    }

    checkForDupplicateCategory(params){
        return this.dataService.checkForDupplicateCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new BidCalculatorService(dataService);
    }
}

BidCalculatorService.factory.$inject = ['dataService'];
export default BidCalculatorService;
