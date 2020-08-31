// LINT_TAG CD1A10ED16408B73F0CD3EB0BF858B7E8A19EDCE4CC02F7F808F7DA720AFFC16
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

