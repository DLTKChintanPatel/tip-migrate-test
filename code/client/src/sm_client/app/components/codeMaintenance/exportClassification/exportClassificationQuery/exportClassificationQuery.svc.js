// LINT_TAG 2B5978C39A98259D71649699A9C42D7B0E4DFB2B0CFE7EE22F96C27092A69464
'use strict';

class ExportClassificationQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getExportClassificationList(params) {
        return this.dataService.getExportClassificationForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ExportClassificationQueryService(dataService);
    }
}

ExportClassificationQueryService.factory.$inject = [ 'dataService' ];
export default ExportClassificationQueryService;
