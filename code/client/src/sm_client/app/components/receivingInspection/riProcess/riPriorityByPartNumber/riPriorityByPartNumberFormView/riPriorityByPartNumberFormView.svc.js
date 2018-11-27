// LINT_TAG C53EE05A303856C75DC26DF91AE73D200781CCC7C2EFCDC941D1C387C49FDDF1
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
