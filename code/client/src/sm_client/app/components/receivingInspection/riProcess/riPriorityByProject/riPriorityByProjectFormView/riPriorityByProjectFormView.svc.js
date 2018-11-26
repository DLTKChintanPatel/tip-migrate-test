// LINT_TAG 694D1C163FE369692375F4E0CBB8E33A8A46E3FC495ED69116414964C4A0049A
'use strict';

class RiPriorityByProjectFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return new Promise((resolve, reject) => {
            resolve({riPriorityByProjectRecord:
                {project:"Added", businessUnit: "ORA"}
            });
        });
    }

    static factory ( dataService ) {
        return new RiPriorityByProjectFormViewService( dataService );
    }
}

RiPriorityByProjectFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectFormViewService;
