// LINT_TAG E9CBFC47DBB9D219420C297C065D40F2497F43248A08743B7C306E07464B8B07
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

			
