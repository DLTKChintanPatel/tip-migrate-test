// LINT_TAG 917F4399D78D988E8131478B8BA6D82BAF7CD6C79F9A7A792CD1819DAAA65BB6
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