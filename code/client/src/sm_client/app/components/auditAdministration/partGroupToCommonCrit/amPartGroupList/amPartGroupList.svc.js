// LINT_TAG F51AB682F7C2679B5CEA59CDAA51D5D648750C4304BC3630120BDABD5155F9A2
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

			
