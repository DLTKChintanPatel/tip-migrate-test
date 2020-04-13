// LINT_TAG C1EBFF48A67D26EC2FB35C641F865C3554B84968F34A755A755FCF4D44DEAEC6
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

woPriorityService.factory.$inject = [ 'dataService' ];
export default woPriorityService;
