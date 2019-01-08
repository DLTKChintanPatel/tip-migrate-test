// LINT_TAG 3491BC6E65D99BDDCA7EB5ADB2BE5C56AAD0304DCF986F7F6C3FA024769689
'use strict';

class ProjectService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateProject(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ProjectService(dataService);
    }
}

ProjectService.factory.$inject = ['dataService'];
export default ProjectService;
