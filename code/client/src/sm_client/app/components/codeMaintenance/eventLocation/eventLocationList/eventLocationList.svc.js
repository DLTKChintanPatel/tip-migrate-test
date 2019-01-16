// LINT_TAG ECA5B1600AD840020BEA5F6FFA78B4263A16ABB7F4F9F7F0E02420392162B477
'use strict';

class EventLocationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'eventLocation',
                caption: lang.EVENT_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'eventLocDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },

        ]
        return columns;
    }

    static factory(dataService) {
        return new EventLocationListService(dataService);
    }
}

EventLocationListService.factory.$inject = ['dataService'];
export default EventLocationListService;
