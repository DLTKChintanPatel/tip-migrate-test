// LINT_TAG 12D114BBD08ADA8C95FAF079EC6F77C48E876D63C87FFB0A4805E72249E345BA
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
