// LINT_TAG EA7BB46CAD5B755F0D093F17BBE4B626D3F611D5BF4CB710FDCDF65826F81F6A
'use strict';

class ipTypeParamsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpGlobalParamsHistoryList(request){
        return this.dataService.getIpGlobalParamsHistoryList(request).then(result => result.data);
    }

    getIpTypeListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'ipsetupSn',
                caption: lang.INSPECTION_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'ipsetupSn',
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
                dataField: 'revisedBy',
                caption: lang.REVISION
            }, 
            {
                alignment: 'center',
                dataField: 'revisedBy',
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
