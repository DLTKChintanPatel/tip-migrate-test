// LINT_TAG EF9244A157CF800EC7DDF375C8872B8FBD275840F0ED695F0A76CA3D520BAA2F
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
