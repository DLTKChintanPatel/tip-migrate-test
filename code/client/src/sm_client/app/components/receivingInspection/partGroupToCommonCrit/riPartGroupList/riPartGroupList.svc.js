// LINT_TAG 43736A65E1233897D231B6F0FB301CFA5B7F17155511A9BEF718E9B1CA456008
'use strict';
import $log from 'hlog';

class RiPartGroupListService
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
        return new RiPartGroupListService(dataService);
    }
}

RiPartGroupListService.factory.$inject = ['dataService'];
export default RiPartGroupListService;

			
