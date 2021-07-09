// LINT_TAG 24440BB788E54590A937A292B6E4049FAD2383E9A3D7F36589F89A4AEB4966B3
'use strict';

class ImportExportBuSettingsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getVersionInfo() {
        return this.dataService.getVersionInfo().then(result => result.data.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ImportExportBuSettingsService( dataService );
    }
}

ImportExportBuSettingsService.factory.$inject = [ 'dataService' ];
export default ImportExportBuSettingsService;