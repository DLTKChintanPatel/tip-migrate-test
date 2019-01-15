// LINT_TAG 9BE1838D29335F190C0E905DF54C8378073EEC315BE5738E58F91886F8254C1C
'use strict';

class EnvironmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateEnvironment(params).then(result => result.data);
    }

    static factory(dataService) {
        return new EnvironmentService(dataService);
    }
}

EnvironmentService.factory.$inject = ['dataService'];
export default EnvironmentService;
