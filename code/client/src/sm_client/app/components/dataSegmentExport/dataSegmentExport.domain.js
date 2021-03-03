// LINT_TAG 672B12A919CB4E51B1F6127898D427DCE15BC2DF6A409592DDD5D8E142250FBF
'use strict';

class DataSegmentExportDomain {
    constructor () {
        this.clear();
    }

    clear () {
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.dataSegmentExportListGridData = [];
        this.dataSegmentExportListGridDataResult = [];
    }
    static factory () {
        return new DataSegmentExportDomain();
    }
}

export default DataSegmentExportDomain;
