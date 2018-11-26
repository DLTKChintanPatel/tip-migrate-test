// LINT_TAG 20850AD42B6A29266B4B42544F1C470BB22ABEF27ACCF092959E6989E0245159
'use strict';

class RiPriorityByPoLineNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiPriorityByPoLineNumberRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateRiPriorityByPoLineNumber(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByPoLineNumberService( dataService );
    }
}

RiPriorityByPoLineNumberService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberService;