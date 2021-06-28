// LINT_TAG 6C29FC183735EBC9C70BC2F2A2E1B0A8BE23072EF69E94FFAA6BC05AC3152D5D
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
                "dataField": 'drawing',
                "caption":   lang.DRAWING
            },
            {
                "alignment": 'center',
                "dataField": 'drawingNumber',
                "caption":   lang.DRAWING_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER

            }
        ];
        return columns;
    }
}

CharManagementListService.factory.$inject = [ 'dataService' ];

export default CharManagementListService;