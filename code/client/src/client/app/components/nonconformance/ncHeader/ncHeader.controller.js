'use strict';
import $log from 'hlog';

class NcHeaderController {
    constructor($state) {
        this.name = 'ncHeader';
        this.$state = $state;
    }

    onclickReassign(selecteditems) {
        $log.info('Reassign Onclick');
        this.$state.go("app.nonconformance.ncreassign");
    }

    onclickSerialNum(selecteditems) {
        $log.info('Serial Number Onclick');
        this.$state.go("app.nonconformance.ncserialnumberlist");
    }

    onclickWorkFlow(selecteditems) {
        $log.info('Workflow Onclick');
        this.$state.go("app.nonconformance.ncworkflow");
    }

    onclickNonconformance(selecteditems) {
        $log.info('Nonconformance Onclick');
        this.$state.go("app.nonconformance.nccreate");
    }
}


export default NcHeaderController;
