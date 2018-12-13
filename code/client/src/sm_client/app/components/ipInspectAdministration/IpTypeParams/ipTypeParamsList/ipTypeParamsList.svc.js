// LINT_TAG 592F2B4E7032DA7746F84F7DD40F02A7C7ED78C34E7F9E6F519D774B979EC8F6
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
                caption: lang.DATE_REVISED,
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.revisionDate)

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
