// LINT_TAG 5BE643DBDC5B98CDB4525996C1806D89EFF861F200519D4C2C485CEC39766887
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
            {
                "alignment":      'left',
                "dataField":      'logTrace',
                "caption":        lang.LOG_TRACE,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false
            }
        ];
        return columns;
    }

    getAgentLog(params) {
        return this.dataService.getAgentLog(params).then(result => result.data);
    }

    triggerRunOnce(params) {
        return this.dataService.runOnceAgentBackgroundProcessHostToStg(params).then(result => result.data);
    }

    static factory (dataService) {
        return new agentLogService(dataService);
    }
}

agentLogService.factory.$inject = [ 'dataService' ];
export default agentLogService;