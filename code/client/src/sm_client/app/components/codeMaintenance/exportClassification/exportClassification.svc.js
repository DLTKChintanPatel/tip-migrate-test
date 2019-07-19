// LINT_TAG 82B6659AFFAB5BCF0C73A13F1684AFA576E02541367883AE14D087DC83CD8FA3
'use strict';

class ExportClassificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteOrReactivateExportClassificationRecord(params) {
        return this.dataService.saveOrUpdateExportClassificationForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ExportClassificationService(dataService);
    }
}

ExportClassificationService.factory.$inject = [ 'dataService' ];
export default ExportClassificationService;
