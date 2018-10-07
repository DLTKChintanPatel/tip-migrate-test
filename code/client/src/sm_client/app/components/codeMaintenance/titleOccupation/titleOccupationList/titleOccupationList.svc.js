// LINT_TAG 7820CCBD183537851CB7FC016BBCB633CF68AD90038CA5B06659B53738E7A126
'use strict';
import $log from 'hlog';

class TitleOccupationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'personnelTitle',
                caption: lang.TITLE_OCCUPATION
            },
            {
                alignment: 'center',
                dataField: 'personnelTitleDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new TitleOccupationListService(dataService);
    }
}

TitleOccupationListService.factory.$inject = ['dataService'];
export default TitleOccupationListService;
