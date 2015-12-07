'use strict';
import $log from 'hlog';

class NcHeaderController {
    constructor() {
        this.name = 'ncHeader';
    }

    onclickReassign(selecteditems) {
        $log.debug('Reassign Onclick');
        location.href = '#app/ncreassign';
    }

    onclickSerialNum(selecteditems) {
        $log.debug('Serial Number Onclick');
        location.href = '#app/ncserialnumbers';
    }

    onclickWorkFlow(selecteditems) {
        $log.debug('Workflow Onclick');
        location.href = '#app/ncworkflow';
    }

    onclickNonconformance(selecteditems) {
        $log.debug('Nonconformance Onclick');
        location.href = '#app/nccreate';
    }
}


export default NcHeaderController;
