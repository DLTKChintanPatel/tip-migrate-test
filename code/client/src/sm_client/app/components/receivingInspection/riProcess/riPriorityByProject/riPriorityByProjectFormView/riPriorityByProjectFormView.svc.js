// LINT_TAG 664E5713A3A5F9B71943CB537DB2C68F3E78E4738CC0604200DF124040EC0040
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
