// LINT_TAG 3A8D5F2DF73D67946E444C6F3B6147D36725CA41A21DA8243FCC995DA4A86E8C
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
