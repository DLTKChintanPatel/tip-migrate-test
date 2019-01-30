// LINT_TAG 2C7831B73A887162701D1B08EB71A5C5F89C378EC6EBBCAD217FDC0653926A0
'use strict';

class TmCourseTemplateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveUpdateTmCourseTemplate(params) {
        return this.dataService.saveUpdateTmCourseTemplate(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TmCourseTemplateService(dataService);
    }
}

TmCourseTemplateService.factory.$inject = ['dataService'];
export default TmCourseTemplateService;
