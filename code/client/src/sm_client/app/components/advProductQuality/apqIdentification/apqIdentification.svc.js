// LINT_TAG D0795F3E09CD4B0163549255FBBD96979469608068D586276296D06744FCC333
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
