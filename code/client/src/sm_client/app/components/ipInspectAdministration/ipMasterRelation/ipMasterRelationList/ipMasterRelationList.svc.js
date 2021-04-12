// LINT_TAG 115CC538359C7C5C8399C0B10C5666274F8C8199E238670FCB89CB413E050DD8
'use strict';

class ipMasterRelationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new ipMasterRelationListService( dataService );
    }
}

ipMasterRelationListService.factory.$inject = [ 'dataService' ];
export default ipMasterRelationListService;
