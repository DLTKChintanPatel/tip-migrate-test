// LINT_TAG D7BDA6BE25C4EBE0DBB0466447708D5893E473ECFD0445430408133BFBCB194F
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
