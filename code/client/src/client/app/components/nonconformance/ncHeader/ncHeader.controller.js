

'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcHeaderController extends NonConformanceController {
    constructor(dataService, $state, $q, $stateParams, domain) {
        super('ncHeader', dataService, $state, $q);
        this.name = 'ncHeader';
        this.$state = $state;
        this.$stateParams = $stateParams;
        this.domain = domain;

        //this.nonconformCloseResponseDto = this.nonconformCloseResponseDto;
        this.ncCreateObj = $state.params && $state.params.ncCreateObj || null;
        this.nonconformCloseResponseDto = this.domain.nonconformCloseResponseDto ? this.domain.nonconformCloseResponseDto : null;

        $log.info('ncHeader params:', [this.nonconformCloseResponseDto, this.ncCreateObj]);

        this.fromNcClosure = this.$state.previousState.name === 'app.nonconformance.ncclosure';
        this.fromNcCreate = this.$state.previousState.name === 'app.nonconformance.nccreate';
        this.data = null;

        if (this.fromNcClosure) {
            // this is defined in the base nc controller
            this.data = this.nonconformCloseResponseDto;
        } else if (this.fromNcCreate) {
            this.data = this.ncCreateObj;
        }
        if (this.data === null) {
            throw"data didn't get populated from closure or create data";
        }
    }
    onclickReassign(selecteditems) {
        $log.info('Reassign Onclick');
        this.navigateToReassign(null);
        this.$state.go('app.nonconformance.ncreassign');
    }
    onclickSerialNum() {
        $log.info('Serial Number Onclick');
        this.$state.go('app.nonconformance.ncserialnumberlist', { ncCreateObj: this.$stateParams.ncCreateObj });
    }
    onclickWorkFlow() {
        $log.info('Workflow Onclick');
        // show modal
    }
    onclickNonconformance() {
        $log.info('Nonconformance Onclick');
        if (this.fromNcClosure) {
            this.navigateToClosure(null, null);
        }
        if (this.fromNcCreate) {
            // TODO wireup nav to create
            this.navigateToCreate(null, null, null);
        }
    }
}


export default NcHeaderController;
