// LINT_TAG 84F8BA8F8A585B0393702020FCAC4DD6C6BA5822C388FEB665C61503D25F399F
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