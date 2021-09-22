// LINT_TAG 96B3639477B7E39E43375F2A12014BDE16186ED8AA407BB4EEAFE60DD5108875
'use strict';

class ExportImportLogService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getLogGridColumns(lang) {
        let columns = [
            {
                "alignment":      'left',
                "dataField":      'logDate',
                "caption":        lang.LOG_DATE,
                "dataType":       'datetime',
                "format":         "MM/dd/yyyy hh:mm:ss a",
                "width":          100,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false
            },
            {
                "alignment":      'left',
                "dataField":      'logTrace',
                "caption":        lang.LOG_TRACE,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false
            },
        ];
        return columns;
    }

    getExportImportLogs(params) {
        return this.dataService.getExportImportLogs(params).then(result => result.data);
    }

    static factory (dataService) {
        return new ExportImportLogService(dataService);
    }
}

ExportImportLogService.factory.$inject = [ 'dataService' ];
export default ExportImportLogService;