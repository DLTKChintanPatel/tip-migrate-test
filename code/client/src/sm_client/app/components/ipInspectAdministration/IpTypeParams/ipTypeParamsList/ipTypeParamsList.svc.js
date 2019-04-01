// LINT_TAG 6EBAAC4D613EED9B71680ED05F74B2304C20F4351BEC0CC6552B899288E2AA4C
'use strict';

class ipTypeParamsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIPTypeList(){
        return this.dataService.getIPTypeList().then(result => result.data);
    }

    getIpTypeListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'typeCode',
                caption: lang.INSPECTION_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'datetime',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption: lang.REVISION
            }, 
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption: lang.ADMINISTRATOR
            }, 
        ];

        return columns
    }

    static factory ( dataService ) {
        return new ipTypeParamsListService( dataService );
    }
}

ipTypeParamsListService.factory.$inject = [ 'dataService' ];
export default ipTypeParamsListService;
