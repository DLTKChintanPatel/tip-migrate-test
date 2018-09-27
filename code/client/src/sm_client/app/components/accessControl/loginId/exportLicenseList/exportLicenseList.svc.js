// LINT_TAG 67AF3BD5A9D7F5BEFED16868D7427D406D422EE0FA4F1267C4C487BFF72E39A8
'use strict';

class exportLicenseListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getExportLicenseList(request){
        return this.dataService.getExportLicenseList(request).then(result => result.data);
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
