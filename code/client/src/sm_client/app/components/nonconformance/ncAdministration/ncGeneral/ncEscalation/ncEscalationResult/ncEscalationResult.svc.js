// LINT_TAG FC2933ED18DC9A9D9F791569DEC7C364F4575C7780D02D19AD3D19C83BB392DB
'use strict';
import $log from 'hlog';

class ncEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
	

    static factory (dataService) {
        return new ncEscalationResultService(dataService);
    }
}


ncEscalationResultService.factory.$inject = ['dataService'];
export default ncEscalationResultService;