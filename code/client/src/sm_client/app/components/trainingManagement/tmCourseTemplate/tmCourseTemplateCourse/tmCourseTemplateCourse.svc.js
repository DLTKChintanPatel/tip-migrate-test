// LINT_TAG 419F02DB745E6B40D2DA50F7C4BEDD1101D23EDC6D87ED1B65D4210412978765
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
