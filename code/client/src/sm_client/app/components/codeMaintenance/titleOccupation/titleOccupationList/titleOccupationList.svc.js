// LINT_TAG 2EDF9C11E2A4571CB1AEF7B8204CD251C4C1A1CF1C24F1BE54137844252373A7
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
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataType:  'date',
                caption:   lang.DATE_REVISED,
                dataField: 'dateRevised',
                format:    'MM/dd/yyyy HH:mm:ss'
            }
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
