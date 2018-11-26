// LINT_TAG 6228EEC05A6AB3368DE9C701F9161E1359EA12F2F7609FECEC6164A709F99083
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
