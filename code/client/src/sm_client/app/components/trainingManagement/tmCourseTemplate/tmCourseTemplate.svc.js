// LINT_TAG ECB9912662172A5BAEC872E1970077BEE5CD767D76C20A8AD6713146612B1E2C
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
