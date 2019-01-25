// LINT_TAG 20EE130F105DA272BEE42A167E17059B3A4B3FC3F9CA448A4A9F31B4DEED672E
'use strict';
import $log from 'hlog';

const GT = new WeakMap();
class GtProcessDomain {
    constructor () {
        GT.set( this, {} );
        this.memoMap = new Map();
        this.isStateFromGtUIConfig = false;
        this.gtSelectRow = { };
        this.gtProcessListGridData = [];
        this.flagChange = false;
        this.gtMapSource = null;
    }

    static factory () {
        return new GtProcessDomain();
    }
}

export default GtProcessDomain;