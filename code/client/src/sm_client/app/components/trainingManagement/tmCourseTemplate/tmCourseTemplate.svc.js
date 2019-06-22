// LINT_TAG 1F7AEE5A3794F71EA08FFC4752FFBED147DEC1D77EBD81FA1693BCE22124AF0E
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
