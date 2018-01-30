'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierCategoryService {

    constructor(dataService) {
        this.dataService = dataService;
    }


    getDispositionScaleFactorsGridColumns(lang, checkForDups){
         let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'ncDisposition',
                caption: lang.NC_DISPOSITION, //'NC Disposition'
                validationRules: [
                    {
                    type: 'required'
                    }, 
                    { 
                        type: 'custom', 
                        validationCallback: checkForDups
                    }
                ],
            }, 
            {
                alignment: 'center',
                dataField: 'scaleFactor',
                dataType: 'number',
                format: { type: 'fixedPoint', precision: 2 },
                validationRules: [{
                    type: 'required'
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

    saveSrCategory(params){
        return this.dataService.saveSrCategory(params).then(result => result.data);
    }

    deleteSrCategory(params) {
        return this.dataService.deleteSrCategory(params).then(result => result.data);
    }

    getReceivingScaleFactorsGridColumns(lang, checkForDups){
         let columns = [
            { 
                allowEditing: false,
                alignment: 'center',
                dataField: 'daysEarlyLate',
                caption: lang.DAYS_EARLY_LATE, //'Days(Early/Late)'
                dataType: 'number',
                validationRules: [{
                    type: 'required'
                }, 
                { 
                    type: 'custom', 
                    validationCallback: checkForDups
                }
                ],
            }, 
            {
                alignment: 'center',
                dataField: 'scaleFactor',
                caption: lang.SCALE_FACTOR, //'Scale Factor'
                dataType: 'number',
                format: { type: 'fixedPoint', precision: 2 },
                validationRules: [{
                    type: 'required'
                }],
            }
        ];
        return columns;
    }

     getPOScaleFactorsGridColumns(lang, checkForDups){
         let columns = [
            { 
                allowEditing: false,
                alignment: 'center',
                dataField: 'daysEarlyLate',
                caption: lang.DAYS_EARLY_LATE, //'Days(Early/Late)'
                dataType: 'number',
                validationRules: [{
                    type: 'required'
                }, 
                { 
                    type: 'custom', 
                    validationCallback: checkForDups
                }],
            }, 
            {
                alignment: 'center',
                dataField: 'scaleFactor',
                caption: lang.SCALE_FACTOR, //'Scale Factor'
                dataType: 'number',
                format: { type: 'fixedPoint', precision: 2 },
                validationRules: [{
                    type: 'required'
                }],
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
                caption: lang.Receiving_Date_Scheduled
            },
            {
                alignment: 'center',
                dataField: 'useRecDatePromised',
                caption: lang.Receiving_Date_Originally_Promised
            },
            {
                alignment: 'center',
                dataField: 'useRecDateMRP',
                caption: lang.Receiving_Date_MRP_Needed
            },
            {
                alignment: 'center',
                dataField: 'usePoDateScheduled',
                caption: lang.PO_Date_Scheduled
            },
            {
                alignment: 'center',
                dataField: 'usePoDatePromised',
                caption: lang.PO_Date_Originally_Promised
            },
            {
                alignment: 'center',
                dataField: 'usePoDateMRP',
                caption: lang.PO_Date_MRP_Needed
            }
        ];
        return columns;
    }

    getSupplierHistoryCommentsData(params){
        return this.dataService.getSupplierHistoryComments(params).then(result => result.data);
    }

    getQualitativeScaleFactorsGridColumns(lang, checkForDups){
         let columns = [
            { 
                allowEditing: false,
                alignment: 'center',
                dataField: 'qicCode',
                caption: lang.Qualitative_Indicator_Code,
                validationRules: [{
                    type: 'required'
                }, 
                { 
                    type: 'custom', 
                    validationCallback: checkForDups
                }], 
            }, 
            {
                alignment: 'center',
                dataField: 'qicWeight',
                caption: lang.WEIGHT,
                dataType: 'number',
                format: { type: 'fixedPoint', precision: 2 },
                validationRules: [{
                    type: 'required'
                }],
            }
        ];
        return columns;
    }

    checkForDupplicateCategory(params){
        return this.dataService.checkForDupplicateCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCategoryService(dataService);
    }
}

SupplierCategoryService.factory.$inject = ['dataService'];
export default SupplierCategoryService;
