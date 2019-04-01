// LINT_TAG 7EF44AB0E61AFAC69C4848369751B77E7A35DF9129430C25A4324AD5803CCF26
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
