// LINT_TAG 2DE4C911BE89DC015AB149D20B5780A10544243625F9618A61DC1E324F6885F4
'use strict';

class itemMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
        this.controlTypeList = [];
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    validatePartNum(request) {
        return this.dataService.validatePartNum(request).then(result => result.data);
    }

    getCommodityCode(request) {
        return this.dataService.getCommodityList(request).then(result => result.data);
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    getSavedCustomElementDataForIm ( request ) {
        return this.dataService.getSavedCustomElementDataForItemMaster( request ).then( result => result.data );
    }

    saveImCustomElementData ( request ) {
        return this.dataService.saveImCustomElementData( request ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getIntervalControlListGridColumns (lang) {
        this.controlTypeList = [
            { "value": 'Use', "label": lang.USE },
            { "value": 'Hours', "label": lang.HOURS }
        ];
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'controlType',
                "dataType":  'string',
                "caption":   lang.CONTROL_TYPE,
                "lookup":    {
                    "dataSource":  this.controlTypeList,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment": 'center',
                "dataField": 'interval',
                "dataType":  'number',
                "caption":   lang.INTERVAL
            },
            {
                "alignment": 'center',
                "dataField": 'warnAt',
                "dataType":  'number',
                "caption":   lang.WARN_AT
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimited',
                "dataType":  'boolean',
                "caption":   lang.LIFE_LIMITED
            },
            {
                "alignment":    'center',
                "dataField":    'lifeLimit',
                "dataType":     'number',
                "caption":      lang.LIFE_LIMIT,
                "cellTemplate": (container, options) => {
                    if (!options.data.lifeLimited) {
                        container.css('readonly');
                    }
                    container.append(`${options.data.lifeLimit || options.data.lifeLimit == 0 ? options.data.lifeLimit : ''}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'lifeLimitWarnAt',
                "dataType":     'number',
                "caption":      lang.LIFE_LIMIT_WARN_AT,
                "cellTemplate": (container, options) => {
                    if (!options.data.lifeLimited) {
                        container.css('readonly');
                    }
                    container.append(`${options.data.lifeLimitWarnAt || options.data.lifeLimitWarnAt == 0 ? options.data.lifeLimitWarnAt : ''}`);
                }
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new itemMasterPartNumberService( dataService );
    }
}

itemMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default itemMasterPartNumberService;
