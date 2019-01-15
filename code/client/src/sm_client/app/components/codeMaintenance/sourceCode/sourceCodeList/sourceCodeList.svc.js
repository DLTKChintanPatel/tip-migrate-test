// LINT_TAG 52E425ABFE69BB963B3C698861C30C421ED563AC1A9FB2D1F4F4319A83A0DA14
'use strict';

class SourceCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'sourceCode',
                caption: lang.SOURCE_CODE
            },
            {
                alignment: 'center',
                dataField: 'sourceDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new SourceCodeListService(dataService);
    }
}

SourceCodeListService.factory.$inject = ['dataService'];
export default SourceCodeListService;
