// LINT_TAG FB6D19625890A051C1A0C9AC4333EC95B03CA7C1F7F6B805DE8C782B3204DE17
'use strict';
import $log from 'hlog';

class agentLogService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAgentLogGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'logDate',
                "caption":   lang.LOG_DATE,
                "dataType":  'datetime',
                "sortOrder": "desc"
            },
            {
                "alignment": 'center',
                "dataField": 'serviceType',
                "caption":   lang.SERVICE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'processType',
                "caption":   lang.PROCESS_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'agentType',
                "caption":   lang.AGENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'logTrace',
                "caption":   lang.LOG_TRACE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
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

agentLogService.factory.$inject = [ 'dataService' ];
export default agentLogService;