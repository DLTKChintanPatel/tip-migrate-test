// LINT_TAG 1DF122BE25F68D51CA831B5D2F94F7B309B4A1E112C666C748947E8100AD970F
'use strict';

class agentLogService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAgentLogGridColumns(lang) {
        let columns = [
            {
                "alignment":      'left',
                "dataField":      'logDate',
                "caption":        lang.LOG_DATE,
                "dataType":       'datetime',
                "format":         "dd/MM/yyyy hh:mm:ss a",
                "width":          100,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'serviceType',
            //     "caption":   lang.SERVICE_TYPE
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'processType',
            //     "caption":   lang.PROCESS_TYPE
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'agentType',
            //     "caption":   lang.AGENT_TYPE
            // },
            {
                "alignment":      'left',
                "dataField":      'logTrace',
                "caption":        lang.LOG_TRACE,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'businessUnit',
            //     "caption":   lang.BUSINESS_UNIT
            // }
        ];
        return columns;
    }

    getAgentLog(params) {
        return this.dataService.getAgentLog(params).then(result => result.data);
    }

    static factory (dataService) {
        return new agentLogService(dataService);
    }
}

agentLogService.factory.$inject = [ 'dataService' ];
export default agentLogService;