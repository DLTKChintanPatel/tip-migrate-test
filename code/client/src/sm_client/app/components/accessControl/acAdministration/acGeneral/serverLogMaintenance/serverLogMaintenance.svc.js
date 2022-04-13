// LINT_TAG 136F044A3F7941E479DB6FFDEBF03BB966894845FC18EB7CE7608FB231138879
'use strict';

class ServerLogMaintenanceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getServerLogMaintenanceHistList(params) {
        return this.dataService.getServerLogMaintenanceHistList(params).then(result => result.data);
    }

    getLogGridColumns(lang, self) {
        let columns = [
            {
                "alignment":      'left',
                "dataField":      'module',
                "caption":        lang.MODULE,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false,
                "allowEditing":   false,
            },
            {
                "alignment":      'left',
                "dataField":      'loggingLevel',
                "caption":        lang.LOGGING_LEVEL,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false,
                "allowEditing":   true,
            },
            {
                "alignment":    'center',
                "dataField":    'logButton',
                "caption":      lang.LOGS,
                "cellTemplate": function (cellElement, cellInfo) {
                    $('<a/>').addClass('dx-link')
                        .text(lang.VIEW_LOG)
                        .on('dxclick', () => {
                            self.getServerLogs(cellInfo.data.moduleKey,
                                cellInfo.data.loggingLevel);
                        })
                        .appendTo(cellElement);
                },
                "allowEditing": false,
            },
        ];
        return columns;
    }

    getServerLogs(params) {
        return this.dataService.getServerLogs(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ServerLogMaintenanceService(dataService);
    }
}

ServerLogMaintenanceService.factory.$inject = [ 'dataService' ];

export default ServerLogMaintenanceService;