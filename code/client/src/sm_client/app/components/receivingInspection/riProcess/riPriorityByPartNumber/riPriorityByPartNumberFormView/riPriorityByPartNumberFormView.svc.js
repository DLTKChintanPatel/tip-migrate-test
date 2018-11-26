// LINT_TAG 797E2877523FBDD85EF13B6A41767D5A0A390A8736730FF678AE9AC6157323C5
'use strict';

class RiPriorityByPartNumberFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return new Promise((resolve, reject) => {
            resolve({riPriorityByPartNumberRecord:
                {partNumber:"Added", businessUnit: "ORA"}
            });
        });
    }


    static factory ( dataService ) {
        return new RiPriorityByPartNumberFormViewService( dataService );
    }
}

RiPriorityByPartNumberFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberFormViewService;
