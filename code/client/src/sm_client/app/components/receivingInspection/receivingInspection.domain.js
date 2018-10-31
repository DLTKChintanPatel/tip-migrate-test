// LINT_TAG F9AF4CC8732D70F6595B57C1ED2ECA6212F333262E987E16235E625C261A19C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ReceivingInspectionDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.receivingInspectionListData = [];
        this.currentReceivingInspectionGridResults = [];
        this.currentRIIndex = 0;
        this.firstRILoad = false;
        this.currentSelectedRI = {};
        this.RIIdentDeliveryDateDetailListData = [];
    }

    dumpToLog () {
        $log.info( 'receivingInspectionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ReceivingInspectionDomain();
    }
}

export default ReceivingInspectionDomain;