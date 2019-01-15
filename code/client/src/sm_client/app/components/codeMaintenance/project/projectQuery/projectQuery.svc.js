// LINT_TAG C3DB0E09AD504AEBE32910E3DC5553EAA933201964FC369C8318CAA2544BE07A
'use strict';

class ProjectQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getProjectList(params) {
        return this.dataService.getProjectListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ProjectQueryService(dataService);
    }
}

ProjectQueryService.factory.$inject = ['dataService'];
export default ProjectQueryService;
