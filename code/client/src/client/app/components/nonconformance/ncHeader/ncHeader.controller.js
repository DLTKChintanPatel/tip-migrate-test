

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
        this.ncCreateObj = $state.params.ncCreateObj;
        this.nonconformCloseResponseDto = this.domain.nonconformCloseResponseDto;

        $log.info('ncHeader params:', [this.nonconformCloseResponseDto, this.ncCreateObj]);

        this.fromNcClosure = this.$state.previousState.name === 'app.nonconformance.ncclosure';
        this.fromNcSerialNumberList = this.$state.previousState.name === 'app.nonconformance.ncserialnumberlist';

        this.data = null;

        if (this.fromNcClosure) {
            this.data = this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto;
        } else if (this.fromNcCreate) {
            this.data = this.ncCreateObj;
        } else if (this.fromNcSerialNumberList) {
            // todo clean this up. need better way to deal w/ serialnumber
            if ((this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto) && this.ncCreateObj) {
                throw 'this should not happen';
            }

            if (this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto) {
                this.data = this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto;
            }
            if (this.ncCreateObj) {
                this.data = this.ncCreateObj;
            }
        }

        if (this.data === null) {
            $log.error("data didn't get populated from closure or create data");
            this.navigateToList();
        }

        this.serialNumbers = this.data.serialNumbers;
        this.ncStatus = this.data.ncStatus;
    }
    onclickReassign(selecteditems) {
        $log.info('Reassign Onclick');
        this.navigateToReassign(null);
        this.$state.go('app.nonconformance.ncreassign');
    }
    onclickSerialNum() {
        $log.info('Serial Number Onclick');
        this.navigateToSerialNumberList(this.serialNumbers, this.ncStatus, this.$stateParams.ncCreateObj);
        //this.$state.go('app.nonconformance.ncserialnumberlist', { ncCreateObj: this.$stateParams.ncCreateObj });
    }
    onclickWorkFlow() {
        $log.info('Workflow Onclick');
        // show modal
    }
    onclickNonconformance() {
        $log.info('Nonconformance Onclick');
        if (this.fromNcClosure) {
            // TODO  (nonconformanceListDto, taskPlanComplete)
            this.navigateToClosure(null, null);
        }
        if (this.fromNcCreate) {
            // TODO (ncCreateObj, nonconformanceListDto, ncSerial)
            this.navigateToCreate(null, null, null);
        }
    }
}


export default NcHeaderController;
