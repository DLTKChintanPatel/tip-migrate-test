// LINT_TAG 741E7CCE628675B83FB91B9FC9756BB91424E364F3F886645A1E1DD859F550E4
'use strict';

class exportLicenseListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getLoginIdExportLicenseList(request){
        return this.dataService.getLoginIdExportLicenseList(request).then(result => result.data);
    }

        
    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'exportLicense',
                caption: lang.EXPORT_LICENSE
            },
            {
                alignment: 'center',
                dataField: 'exportLicenseDesc',
                caption: lang.EXPORT_LICENSE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
       ];
       return columns;
    }

    static factory ( dataService ) {
        return new exportLicenseListService( dataService );
    }
}

exportLicenseListService.factory.$inject = [ 'dataService' ];
export default exportLicenseListService;
