// LINT_TAG 86BB7DF67A83035E11FA64C01A220798EF95920E2CB18815EEAB42FD979D1798
'use strict';

class ChTypeRelProgramCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeToProgramList(params) {
        return this.dataService.getChTypeToProgramList(params).then(result => result.data);
    }

    saveUpdateChTypeToProgram(params) {
        return this.dataService.saveUpdateChTypeToProgram(params).then(result => result.data);
    }

    deleteChTypeToProgram(params) {
        return this.dataService.deleteChTypeToProgram(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChTypeRelProgramCodeService(dataService);
    }
}

ChTypeRelProgramCodeService.factory.$inject = ['dataService'];
export default ChTypeRelProgramCodeService;