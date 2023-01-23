// LINT_TAG F4F8A59E2F8DB7333A93E0B3C6EDD56B5574F60AA4B79CC2E08D65610B40095F
'use strict';

class DataSegmentExportService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new DataSegmentExportService( dataService );
    }
}

DataSegmentExportService.factory.$inject = [ 'dataService' ];

export default DataSegmentExportService;