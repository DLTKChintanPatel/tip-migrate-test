// LINT_TAG 9CA27BD38E289DB87B0EC38EE92DD49BD07D32361A9CE4063419B0FBC7BDDEDE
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
