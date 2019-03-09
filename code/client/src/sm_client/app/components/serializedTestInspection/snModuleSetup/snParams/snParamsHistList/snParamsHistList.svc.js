// LINT_TAG 592F2B4E7032DA7746F84F7DD40F02A7C7ED78C34E7F9E6F519D774B979EC8F6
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
