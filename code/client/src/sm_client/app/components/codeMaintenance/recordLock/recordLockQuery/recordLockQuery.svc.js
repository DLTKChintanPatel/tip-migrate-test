// LINT_TAG 4C78AFFAF80BB491A79C8E0C047531D76C42E39BDEE7F5FF30DE4FD0A3021307
'use strict';

class RecordLockQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRecordLockQueryResult(params) {
        return this.dataService.getRecordLockQueryResult(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RecordLockQueryService( dataService );
    }
}

RecordLockQueryService.factory.$inject = [ 'dataService' ];
export default RecordLockQueryService;