// LINT_TAG 3DD7F9D38C7A83E9ACF8D4796155B5240272AEA92711DC37B65EBA997A8A0838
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