// LINT_TAG 3D3A4164C15C8169E4D3EEE8E3948E5FBEA393687B15777FC99773A620D02065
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
