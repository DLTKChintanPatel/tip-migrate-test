// LINT_TAG 13F40E0B125FADC6A19FD6C159FFED608FB94D17767A8E8535591C098719CF1C
'use strict';

class RiPriorityByPoLineNumberFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return new Promise((resolve, reject) => {
            resolve({riPriorityByPoLineNumberRecord:
                {poNumber:"Added", businessUnit: "ORA"}
            });
        });
    }

    static factory ( dataService ) {
        return new RiPriorityByPoLineNumberFormViewService( dataService );
    }
}

RiPriorityByPoLineNumberFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberFormViewService;
