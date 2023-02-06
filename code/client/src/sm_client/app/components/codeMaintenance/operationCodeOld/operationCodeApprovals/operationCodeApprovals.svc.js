// LINT_TAG 61B5D4D3C0300A54F8A21CEE908BCBF633043B08188B9A61353BB664A271815E
class OperationCodeApprovalsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new OperationCodeApprovalsService(dataService);
    }
}

OperationCodeApprovalsService.factory.$inject = [ 'dataService' ];
export default OperationCodeApprovalsService;