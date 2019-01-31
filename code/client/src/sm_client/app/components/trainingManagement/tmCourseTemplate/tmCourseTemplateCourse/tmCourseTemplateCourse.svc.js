// LINT_TAG 516A1481FAC2CE630882EF5DAA71EFC4A66481D4D1C620627590D92F7EACE1F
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
