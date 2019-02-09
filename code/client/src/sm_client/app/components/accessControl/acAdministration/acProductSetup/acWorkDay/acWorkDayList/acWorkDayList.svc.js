// LINT_TAG 32AB05928E733FCD3E004922CBB3BFC6776E9F7E0AED2AEC9F2D040791C7F89F
'use strict';

class AcWorkDayListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAcWorkDays(params) {
        return this.dataService.getAcWorkDays(params).then(result => result.data);
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'calendarDate',
                "dataType": 'date',
                "caption":   lang.DATE_CALENDAR
            },
            {
                "alignment": 'center',
                "dataField": 'workDay',
                "caption":   lang.WORK_DAY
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
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AcWorkDayListService( dataService );
    }
}

AcWorkDayListService.factory.$inject = [ 'dataService' ];
export default AcWorkDayListService;