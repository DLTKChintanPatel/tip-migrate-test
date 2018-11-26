// LINT_TAG 95E9A75C7C3154184CE042A786A45ED821DA497A70365EDB33D0AB3721DC6278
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
