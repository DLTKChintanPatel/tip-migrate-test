// LINT_TAG ADC38BD89A397BF8FC9619078297F87F921BAF1FF2772E5447983E64863052A3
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
