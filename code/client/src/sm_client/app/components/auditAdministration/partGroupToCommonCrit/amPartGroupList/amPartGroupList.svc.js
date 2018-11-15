// LINT_TAG D25CBFBD2B9FD53BD98F662E6069D38C03A6A1C1024C819890A2C59E3995863
'use strict';
import $log from 'hlog';

class AmPartGroupListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            }, 
            {
                alignment: 'center',
                dataField: 'partGroupDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new AmPartGroupListService(dataService);
    }
}

AmPartGroupListService.factory.$inject = ['dataService'];
export default AmPartGroupListService;

			
