// LINT_TAG 669C67EA138457B11345D7527E9932AF53FB120B10BBD890FD8C213BD2B7A352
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
                dataType : 'date',
                caption: lang.DATE_REVISED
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
