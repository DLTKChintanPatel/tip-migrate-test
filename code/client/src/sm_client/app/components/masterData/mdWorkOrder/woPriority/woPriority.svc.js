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
}

woPriorityService.factory.$inject = ['dataService'];
export default woPriorityService;
