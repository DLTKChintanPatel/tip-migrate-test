// LINT_TAG E7DFD4A9D6946610185E981D2846C081B7A2F60778FA409B7797A0B15B712AB
'use strict';

class EventLocationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'eventLocation',
                "caption":   lang.EVENT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'eventLocDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new EventLocationListService(dataService);
    }
}

EventLocationListService.factory.$inject = [ 'dataService' ];
export default EventLocationListService;
