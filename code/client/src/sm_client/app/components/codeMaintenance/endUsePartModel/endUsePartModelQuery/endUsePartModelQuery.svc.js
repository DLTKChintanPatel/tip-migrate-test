// LINT_TAG D548CFC2F5098EC984BBA77DFD50C89D8BBFD59181A5EEC89E3E46673AA4FC12
'use strict';

class EndUsePartModelQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getEndUsePartModelList(params) {
        return new Promise((resolve, reject) => {
            resolve({ "departmentList": [
                { "deptCode": "sdfsfd" },
                { "deptCode": "ABCD" },
                { "deptCode": "EFGH" },
            ] });
        });
        // return this.dataService.getEndUsePartModelListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new EndUsePartModelQueryService( dataService );
    }
}

EndUsePartModelQueryService.factory.$inject = [ 'dataService' ];
export default EndUsePartModelQueryService;