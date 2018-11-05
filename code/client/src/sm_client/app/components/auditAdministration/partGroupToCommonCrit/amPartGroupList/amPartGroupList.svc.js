// LINT_TAG 6564E5E224AE5AF906E88BA3B26277BCA5148970238091279078CD45306E804C
'use strict';
import $log from 'hlog';

class AmPartGroupListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: 'Part Group'
            }, 
            {
                alignment: 'center',
                dataField: 'partGroupDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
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

			
