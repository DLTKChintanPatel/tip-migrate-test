// LINT_TAG 771E1AC568A3AD08D82C9FC30720BA03B479917DEC7A015390D84B84CBB454D8
'use strict';

class ServerLogMaintenanceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getServerLogMaintenanceHistList(params) {
        return this.dataService.getServerLogMaintenanceHistList(params).then(result => result.data);
    }

    deleteServerLogEmailAttachments(params, hideLoadPanel) {
        return this.dataService.deleteServerLogEmailAttachments(params, hideLoadPanel).then(result => result.data);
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
                "dataField":      'logLevel',
                "caption":        lang.LOGGING_LEVEL,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false,
                "allowEditing":   false,
            },
            {
                "alignment":    'center',
                "dataField":    'logButton',
                "caption":      lang.LOGS,
                "cellTemplate": (cellElement, cellInfo) => {
                    $('<a/>').addClass('dx-link')
                        .text(lang.VIEW_LOG)
                        .on('dxclick', () => {
                            self.getServerLogs(cellInfo.data.moduleKey,
                                cellInfo.data.logLevel);
                        })
                        .appendTo(cellElement);
                },
                "allowEditing": false,
            },
        ];
        return columns;
    }

    getGridDataSource(lang) {
        return [ {
            "module":    lang.ACCESS_CONTROL,
            "moduleKey": lang.AC_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.ADV_PRODUCT_QUALITY,
            "moduleKey": lang.APQ_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.AUDIT_MANAGEMENT,
            "moduleKey": lang.AM_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.CORRECTIVE_ACTION,
            "moduleKey": lang.CA_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.CHANGE_MANAGEMENT,
            "moduleKey": lang.CM_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.COMPLAINT_HANDLING,
            "moduleKey": lang.CH_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.DOCUMENT_MANAGEMENT,
            "moduleKey": lang.DM_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.FAILURE_MODE_EFFECTS,
            "moduleKey": lang.FME_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.GAGE_AND_TOOL_MANAGEMENT,
            "moduleKey": lang.GT_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.IN_PROCESS_INSPECTION,
            "moduleKey": lang.IP_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.MASTER_DATA,
            "moduleKey": lang.MD_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.NONCONFORMANCE,
            "moduleKey": lang.NC_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.RECEIVING_INSPECTION,
            "moduleKey": lang.RI_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.RISK_MANAGEMENT,
            "moduleKey": lang.RSK_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.SERIALIZED_TEST_AND_INSPECTION,
            "moduleKey": lang.SN_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.STATISTICAL_PROCESS_CONTROL,
            "moduleKey": lang.SPC_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.SUPPLIER_MANAGEMENT,
            "moduleKey": lang.SM_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.TEMPERATURE_CONTROLLED_MATERIAL,
            "moduleKey": lang.TCM_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.TRAINING_MANAGEMENT,
            "moduleKey": lang.TM_MODULE,
            "logButton": ""
        },
        {
            "module":    lang.INBOUND_INTERFACE_LOGS,
            "moduleKey": lang.INBOUND_AGENT_LOGS,
            "logButton": ""
        },
        {
            "module":    lang.OUTBOUND_INTERFACE_LOGS,
            "moduleKey": lang.OUTBOUND_AGENT_LOGS,
            "logButton": ""
        } ];
    }

    getToolBarItems () {
        return [
            "undo",
            "redo",
            "separator", {
                "formatName":   "size",
                "formatValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ]
            }, {
                "formatName":   "font",
                "formatValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
            },
            "separator",
            "bold",
            "italic",
            "strike",
            "underline",
            "separator",
            "alignLeft",
            "alignCenter",
            "alignRight",
            "alignJustify",
            "separator", {
                "formatName":   "header",
                "formatValues": [ 1, 2, 3, 4, 5, false ]
            },
            "separator",
            "orderedList",
            "bulletList",
            "separator",
            "color",
            // "background",
            "separator",
            // "link",
            // "image",
            "separator",
            "clear",
        ];
    }

    getServerLogs(params) {
        return this.dataService.getServerLogs(params).then(result => result.data);
    }

    getServerLogsForEmail(params) {
        return this.dataService.getServerLogsForEmail(params).then(result => result.data);
    }

    sendServerLogEmail(params) {
        return this.dataService.sendServerLogEmail(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ServerLogMaintenanceService(dataService);
    }
}

ServerLogMaintenanceService.factory.$inject = [ 'dataService' ];

export default ServerLogMaintenanceService;