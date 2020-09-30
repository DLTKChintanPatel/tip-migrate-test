// LINT_TAG FD69509B85823731EB26C1FE470433664F62E2F86DA550E7D010F56BE5CBAB61
'use strict';

class ApqIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateApqRecord(params) {
        return this.dataService.saveOrUpdateApqRecord(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ApqIdentificationService( dataService );
    }
}

ApqIdentificationService.factory.$inject = [ 'dataService' ];
export default ApqIdentificationService;
