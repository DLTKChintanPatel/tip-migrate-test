'use strict';
import $log from 'hlog';

class PartGroupToCommonListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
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

    static factory ( dataService ) {
        return new PartGroupToCommonListService( dataService );
    }
}

PartGroupToCommonListService.factory.$inject = [ 'dataService' ];
export default PartGroupToCommonListService;