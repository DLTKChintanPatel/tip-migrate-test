// LINT_TAG A1B3E1B2D118D99E4A0565B8433FA9B0D28AB601D6C1B7094E202D40A214F446
'use strict';

class EnvironmentQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getEnvironmentList(params) {
        return this.dataService.getEnvironmentListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new EnvironmentQueryService(dataService);
    }
}

EnvironmentQueryService.factory.$inject = ['dataService'];
export default EnvironmentQueryService;
