// LINT_TAG 9F0FA3B7A50C99123B0687E55EAAE6235912C766E99D970E9607BB0C320021E6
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

    saveOrUpdateTitleOccupationData(params) {
        return this.dataService.saveOrUpdateTitleOccupationData(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TitleOccupationListService(dataService);
    }
}

TitleOccupationListService.factory.$inject = ['dataService'];
export default TitleOccupationListService;
