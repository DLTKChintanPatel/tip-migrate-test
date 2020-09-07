// LINT_TAG AB5D412AEEDBA7A9D7148420307A5A0638B788DAAB1D4444BFF9DDFE8D39B831
'use strict';
import $log from 'hlog';

class AmPartGroupListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'partGroupDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new AmPartGroupListService(dataService);
    }
}

AmPartGroupListService.factory.$inject = [ 'dataService' ];
export default AmPartGroupListService;

