// LINT_TAG E655F7D9DA0DD9EEB842A6132AEF4031938C2714B4915A678EADE9CFD8403BC6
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
