// LINT_TAG B38A8BC825C9C2E65CB396C0982650F495A7B3617A3D20D87459745416E44C56
'use strict';

class ncProcessReportTypeIntroductionService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeIntroductionService(dataService);
    }
}

ncProcessReportTypeIntroductionService.factory.$inject = ['dataService'];
export default ncProcessReportTypeIntroductionService;