// LINT_TAG 6F5D4F4AD5DBA2576BD5CDAC399ACDDFF602E10AAECC6651DA8452548C9DC3B2
'use strict';

class ImportExportBuSettingsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getVersionInfo() {
        return this.dataService.getVersionInfo().then(result => result.data.data);
    }

    getExportTypeLists(params) {
        return this.dataService.getExportTypeLists(params).then(result => result.data.data);
    }

    exportBuSettings(params) {
        return this.dataService.exportBuSettings(params).then(result => result.data.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ImportExportBuSettingsService( dataService );
    }
}

ImportExportBuSettingsService.factory.$inject = [ 'dataService' ];
export default ImportExportBuSettingsService;