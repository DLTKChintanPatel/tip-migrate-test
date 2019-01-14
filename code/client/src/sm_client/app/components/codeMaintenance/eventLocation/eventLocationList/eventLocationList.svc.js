// LINT_TAG 39D2D6AE8DC5752C0AE5A7B719E3803B09B7696698344E7DC0414D9B6A27A50B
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
