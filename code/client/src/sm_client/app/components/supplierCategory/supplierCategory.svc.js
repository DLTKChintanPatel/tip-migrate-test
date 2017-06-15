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
                dataField: 'ncDisposition',
                caption: lang.NC_DISPOSITION, //'NC Disposition'
                validationRules: [{
                    type: 'required',
                    message: ''
                }],
            }, 
            {
                alignment: 'center',
                dataField: 'scaleFactor',
                dataType: 'number',
                format: { type: 'fixedPoint', precision: 2 },
                validationRules: [{
                    type: 'required',
                    message: ''
                }],
                caption: lang.NC_SCALE_FACTOR //'Scale Factor'
            }
        ];
        return columns;
    }

    getSupplierCategoryListData(params) {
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
                dataField: 'daysEarlyLate',
                caption: lang.DAYS_EARLY_LATE //'Days(Early/Late)'
            }, 
            {
                alignment: 'center',
                dataField: 'scaleFactor',
                caption: lang.SCALE_FACTOR //'Scale Factor'
            }
        ];
        return columns;
    }

     getPOScaleFactorsGridColumns(lang){
         let columns = [
            { 
                alignment: 'center',
                dataField: 'daysEarlyLate',
                caption: lang.DAYS_EARLY_LATE
            }, 
            {
                alignment: 'center',
                dataField: 'scaleFactor',
                caption: lang.SCALE_FACTOR
            }
        ];
        return columns;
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
                dataField: 'useRecDateScheduled',
                caption: 'Receiving Date Scheduled'
            },
            {
                alignment: 'center',
                dataField: 'useRecDatePromised',
                caption: 'Receiving Date Originally Promised'
            },
            {
                alignment: 'center',
                dataField: 'useRecDateMRP',
                caption: 'Receiving Date MRP Needed'
            },
            {
                alignment: 'center',
                dataField: 'usePoDateScheduled',
                caption: 'PO Date Scheduled'
            },
            {
                alignment: 'center',
                dataField: 'usePoDatePromised',
                caption: 'PO Date Originally Promised'
            },
            {
                alignment: 'center',
                dataField: 'usePoDateMRP',
                caption: 'PO Date MRP Needed'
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
