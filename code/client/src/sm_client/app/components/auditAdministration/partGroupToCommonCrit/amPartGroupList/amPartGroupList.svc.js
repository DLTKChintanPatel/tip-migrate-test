// LINT_TAG EF6C397D3D0EF3ACDBDBCD74659C5A86EE100DD057A1A129AAEF6434F9C8F487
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
                caption: lang.PART_GROUP,
                sortOrder: 'asc'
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

			
