// LINT_TAG 4674B883C3C5653FFD80436BBEA68CB9BF208D10B4002DF9530512342DD7B5FD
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

    updateWorkOrder(params) {
        this.dataService.updateWorkOrder(params);
    }
}

woPriorityService.factory.$inject = [ 'dataService' ];
export default woPriorityService;
