// LINT_TAG D06B6B7E3385F0F0788071C76678A330F801EAFB6ED96C1C2C7A8377BAF5E106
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
