'use strict';
import $log from 'hlog';

class NcHeaderController {
    constructor($log, $state) {
        this.name = 'ncHeader';
        this.$log = $log;
        this.$state = $state;
    }

    onclickReassign(selecteditems) {
        $log.debug('Reassign Onclick');
        this.$state.go("app.nonconformance.ncreassign");
    }

    onclickSerialNum(selecteditems) {
        $log.debug('Serial Number Onclick');
        this.$state.go("app.nonconformance.ncserialnumberlist");
    }

    onclickWorkFlow(selecteditems) {
        $log.debug('Workflow Onclick');
        this.$state.go("app.nonconformance.ncworkflow");
    }

    onclickNonconformance(selecteditems) {
        $log.debug('Nonconformance Onclick');
        this.$state.go("app.nonconformance.nccreate");
    }
}


export default NcHeaderController;
