// LINT_TAG 65F100A6D1D23F5F5AF0D65D8946C782F41BA16CBD09C022248FD12EEA7A8FE5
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
                "format":       "dd/MM/yyyy hh:mm:ss a",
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