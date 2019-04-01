// LINT_TAG 8E4BE72EE58A5F621B4728CFB15B985082A904DAE845F79492C2B6820B657D89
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
