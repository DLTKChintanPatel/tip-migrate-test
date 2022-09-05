// LINT_TAG 453E4FBD6BB47544FA95EA3919A4432D255A05A8043F99E6EBD7379F1B220C34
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
                "format":         "MM/dd/yyyy hh:mm:ss a",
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