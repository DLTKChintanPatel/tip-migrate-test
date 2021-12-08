// LINT_TAG 6B93E1942EC05E90283B132833D1FD1D256156E3F070B9AAAADA3C07AFB8AF
class woPriorityService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new woPriorityService(dataService);
    }

    updateSaveSfePriority(params) {
        this.dataService.updateSaveSfePriority(params);
    }

    updateWorkOrderPriorityOrProject(params) {
        this.dataService.updateWorkOrderPriorityOrProject(params);
    }
}

woPriorityService.factory.$inject = [ 'dataService' ];
export default woPriorityService;
