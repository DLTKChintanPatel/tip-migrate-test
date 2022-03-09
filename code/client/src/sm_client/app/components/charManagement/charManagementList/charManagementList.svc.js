// LINT_TAG 37C93B1050CAF0D2015AF3CE5DD640874C286EAE69E736FA6E91F0BB0E66948E
'use strict';

class CharManagementListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CharManagementListService( dataService );
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'drawingNo',
                "caption":   lang.DRAWING_NO
            },
            {
                "alignment": 'center',
                "dataField": 'drawingRev',
                "caption":   lang.DRAWING_REV

            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION

            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER

            }
        ];
        return columns;
    }
}

CharManagementListService.factory.$inject = [ 'dataService' ];

export default CharManagementListService;