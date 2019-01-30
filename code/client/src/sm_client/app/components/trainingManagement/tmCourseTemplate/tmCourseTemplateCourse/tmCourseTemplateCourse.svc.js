// LINT_TAG 8D85F69AB5DF4E78602FBA543BD14F8446852D8039256A66339265E97E8973FF
'use strict';

class TmCourseTemplateCourseService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new TmCourseTemplateCourseService(dataService);
    }
}

TmCourseTemplateCourseService.factory.$inject = ['dataService'];
export default TmCourseTemplateCourseService;
