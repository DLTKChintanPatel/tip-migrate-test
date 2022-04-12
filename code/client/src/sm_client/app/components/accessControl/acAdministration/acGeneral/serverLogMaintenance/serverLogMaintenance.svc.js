// LINT_TAG 14429DCF5C057A78CC63929CD0EDAE7F93BCCB7E6E15A6201F0DECD7994D3DBB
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
                    // $('<a/>').addClass('dx-link')
                    //     .appendTo(cellElement)
                    //     .dxclick({
                    //         "text": lang.VIEW_LOG,
                    //         "onClick": self.getServerLogs(cellInfo.data.moduleKey,
                    //             cellInfo.data.loggingLevel)
                    //     });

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