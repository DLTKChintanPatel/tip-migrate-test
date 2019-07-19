// LINT_TAG F4295190902B4BF04E34BF0140B6A83E7C79E39A2734315F1E2B45583400FA96
'use strict';

class ExportClassificationFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateExportClassificationForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ExportClassificationFormViewService(dataService);
    }
}

ExportClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default ExportClassificationFormViewService;
