// LINT_TAG FB10200C8D8E69EC11A4CB9DCEF2958ABFB31F6B245A4DA78A031341D99DBD4A
'use strict';

class agentLogService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAgentLogGridColumns(lang) {
        let columns = [
            {
                "alignment":    'left',
                "dataField":    'logDate',
                "caption":      lang.LOG_DATE,
                "dataType":     'datetime',
                "width":        100,
                "allowSorting": false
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
                "alignment": 'left',
                "dataField": 'logTrace',
                "caption":   lang.LOG_TRACE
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