// LINT_TAG E05D53F3E0985F07F79C57CA68782D4BB1505ACB61D1B8B4A8BFEDA4C8E4D9E8
'use strict';

class snParamsHistListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSnParamsHistList(){
        return this.dataService.getSnParamsHistList().then(result => result.data);
    }

    getSnParamsListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'snsetupSn',
                caption: lang.REVISION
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
            }
        ];

        return columns
    }

    static factory ( dataService ) {
        return new snParamsHistListService( dataService );
    }
}

snParamsHistListService.factory.$inject = [ 'dataService' ];
export default snParamsHistListService;
