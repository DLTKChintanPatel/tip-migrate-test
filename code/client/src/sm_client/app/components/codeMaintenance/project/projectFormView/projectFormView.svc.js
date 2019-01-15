// LINT_TAG CE01AEEA000F4998BE06A38416FF21D16E3D5F17ECE6A8D8E55CE38567EE7D9D
'use strict';

class ProjectFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ProjectFormViewService(dataService);
    }
}

ProjectFormViewService.factory.$inject = ['dataService'];
export default ProjectFormViewService;
