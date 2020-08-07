// LINT_TAG F9ECB877321BC031D3238406431A66E0AE65F8A7F3C81771833299BAFC9DAA2D
'use strict';

class riLabelService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new riLabelService(dataService);
    }
}

riLabelService.factory.$inject = [ 'dataService' ];
export default riLabelService;
