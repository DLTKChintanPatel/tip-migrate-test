// LINT_TAG 6164F8BD24E2E84776B37EAE4423863B3803060DDB6C650D28540A05C1E7E314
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

    getAgentInfo(params) {
        return this.dataService.getAgentInfo(params).then(result => result.data);
    }

    changeAgentStatus(params) {
        return this.dataService.changeAgentStatus(params).then(result => result.data);
    }

    static factory (dataService) {
        return new agentLogService(dataService);
    }
}

agentLogService.factory.$inject = [ 'dataService' ];
export default agentLogService;