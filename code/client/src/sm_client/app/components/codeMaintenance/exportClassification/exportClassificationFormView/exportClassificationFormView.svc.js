// LINT_TAG 1085E4ACA267607B080F29F96389CD236ED5DE394123C33F6D969B3E465ACB0C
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
