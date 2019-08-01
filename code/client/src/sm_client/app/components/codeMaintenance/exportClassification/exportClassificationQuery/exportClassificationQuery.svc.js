// LINT_TAG 2A138B6B68EAE3FB1702182A9FFD4E03363D7BCED7653DAAAAF002EA63F967F5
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
