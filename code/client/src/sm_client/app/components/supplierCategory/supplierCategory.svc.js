'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierCategoryService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getDispositionScaleFactorsGridColumns(lang){
         let columns = [
            {
                
                alignment: 'center',
                dataField: 'vendorType',
                caption: lang.NC_DISPOSITION //'NC Disposition'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: lang.NC_SCALE_FACTOR //'Scale Factor'
            }
        ];
        return columns;
    }

    getSupplierListData(params) {
        return this.dataService.getSupplierList(params).then(result => result.data);
    }

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'srCategory',
                caption: lang.SR_CATEGORY
            }, 
            {
                alignment: 'center',
                dataField: 'srCategoryDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'srCategoryRev',
                caption: lang.REVISION
            }, 
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: lang.DATE_REVISED
            }
        ];
        return columns;
    }

    getSrCategoryData(params){
        return this.dataService.getSrCategoryData(params).then(result => result.data);
    }
   
    getReceivingScaleFactorsGridColumns(lang){
         let columns = [
            { 
                alignment: 'center',
                dataField: 'vendorType',
                caption: lang.DAYS_EARLY_LATE //'Days(Early/Late)'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: lang.SCALE_FACTOR //'Scale Factor'
            }
        ];
        return columns;
    }

     getPOScaleFactorsGridColumns(lang){
         let columns = [
            { 
                alignment: 'center',
                dataField: 'vendorType',
                caption: lang.DAYS_EARLY_LATE
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: lang.SCALE_FACTOR
            }
        ];
        return columns;
    }

    getSupplierHistoryData(params) {
        return this.dataService.getSupplierHistory(params).then(result => result.data);
    }

    getHistoryGridColumns(lang){
         let columns = [
            {
                
                alignment: 'center',
                dataField: 'srCategory',
                caption: lang.SR_CATEGORY
            }, 
            {
                alignment: 'center',
                dataField: 'srCategoryDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'srCategoryRev',
                caption: lang.REVISION
            }, 
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            }, 
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'useNcScales',
                caption: lang.USE_NC_DISPOSITION_SCALE_FACTOR
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: lang.DATE_TYPE
            }
        ];
        return columns;
    }

    getSupplierHistoryCommentsData(params){
        return this.dataService.getSupplierHistoryComments(params).then(result => result.data);
    }

    getQualitativeScaleFactorsGridColumns(lang){
         let columns = [
            { 
                alignment: 'center',
                dataField: 'vendorType',
                caption: lang.DAYS_EARLY_LATE
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: lang.SCALE_FACTOR
            }
        ];
        return columns;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCategoryService(dataService);
    }
}

SupplierCategoryService.factory.$inject = ['dataService'];
export default SupplierCategoryService;
