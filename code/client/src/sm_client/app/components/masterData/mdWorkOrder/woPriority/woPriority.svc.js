// LINT_TAG BF7B4870B449E2D7FF56E472D20A967FB0BC8384983534DCF58F8BEECA9369FD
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
