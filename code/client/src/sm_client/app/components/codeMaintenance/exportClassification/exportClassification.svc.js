// LINT_TAG BF6C2151FF10810299B2AD1208812B40375E2D629FA1993D8A09AB5A5673EE6F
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
