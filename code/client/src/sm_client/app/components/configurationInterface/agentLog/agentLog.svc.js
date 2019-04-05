// LINT_TAG 79A83DAE47F63B1997044DB28484932B403F48F518A6CEC0090707C97538F1AB
'use strict';
import $log from 'hlog';

class agentLogService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAgentLogGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'logDate',
                caption: lang.LOG_DATE,
                "dataType" : 'date'
            },
            {
                alignment: 'center',
                dataField: 'serviceType',
                caption: lang.SERVICE_TYPE
            },
            {
                alignment: 'center',
                dataField: 'processType',
                caption: lang.PROCESS_TYPE
            },
            {
                alignment: 'center',
                dataField: 'agentType',
                caption: lang.AGENT_TYPE
            },
            {
                alignment: 'center',
                dataField: 'logTrace',
                caption: lang.LOG_TRACE
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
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

agentLogService.factory.$inject = ['dataService'];
export default agentLogService;