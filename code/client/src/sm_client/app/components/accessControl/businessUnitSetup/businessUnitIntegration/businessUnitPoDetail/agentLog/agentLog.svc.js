// LINT_TAG 43F8DF7DB13DDC6C9D60E791D779EC3078DC8C005015B5943F8AF2C0FA6D2BE8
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