'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';
import lodash from 'lodash';

class NcHeaderController extends NonConformanceController {
    constructor(dataService, $state, $q, $stateParams, domain, $scope) {
        super('ncHeader', dataService, $state, $q, $scope);
        this.name = 'ncHeader';
        this.$state = $state;
        this.$stateParams = $stateParams;
        this.domain = domain;

        //this.nonconformCloseResponseDto = this.nonconformCloseResponseDto;erialNumbers = lodash.forEac
        this.ncCreateObj = $state.params.ncCreateObj;
        this.nonconformCloseResponseDto = this.domain.nonconformCloseResponseDto;

        $log.info('ncHeader params:', [this.nonconformCloseResponseDto, this.ncCreateObj]);

        this.fromNcClosure = this.$state.previousState.name === 'app.nonconformance.ncclosure';
        this.fromNcCreate = this.$state.previousState.name === 'app.nonconformance.nccreate';
        this.fromNcSerialNumberList = this.$state.previousState.name === 'app.nonconformance.ncserialnumberlist';

        // all of the ui elements are bound to this.data
        this.data = null;
        this.serialNumbers = null;
        this.ncStatus = null;

        if (this.fromNcClosure) {
            const temp = this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto;
            this.data = temp;
            this.ncStatus = temp.ncStatus;
            this.serialNumbers = temp.serialNumbers;
        } else if (this.fromNcCreate) {
            this.data = this.ncCreateObj.ncData;
            
            //mob 4/3/16 #32246: Convert from long to string display format
            //Note that getMonth() returns the month number zero based (0-11) therefore a +1 is needed.
            var tempDate = new Date(this.data.ncDateCreat);
            var strDate = tempDate.getMonth() + 1 + '/' + tempDate.getDate() + '/' +  tempDate.getFullYear();
            this.data.ncDateCreatDisplay = strDate;
            
            this.ncStatus = this.ncCreateObj.ncData.ncStatus;
            this.serialNumbers = lodash.map(this.ncCreateObj.ncData.serialMaster, function(serial) {
                return serial.serialNumber;
            });
        } else if (this.fromNcSerialNumberList) {
            // todo clean this up. need better way to deal w/ serialnumber
            if (!(this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto) && !this.ncCreateObj) {
                throw 'this should not happen';
            }
            if (this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto) {
                const temp = this.nonconformCloseResponseDto || this.domain.nonconformCloseResponseDto;
                this.data = temp;
                this.ncStatus = temp.ncStatus;
                this.serialNumbers = temp.serialNumbers;
            }
            if (this.ncCreateObj) {
                this.data = this.ncCreateObj.ncData;
                this.ncStatus = this.ncCreateObj.ncData.ncStatus;
                this.serialNumbers = lodash.map(this.ncCreateObj.ncData.serialMaster, function(serial) {
                    return serial.serialNumber;
                });
            }
        }

        if (this.data === null) {
            $log.error("data didn't get populated from closure or create data");
            this.navigateToList();
        }
        this.isSerialized = this.serialNumbers && this.serialNumbers.length > 0;

        super.activate();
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
        $log.info('Nonconformance Onclick: [state, previous state}', [this.$state, this.$state.previousState]);
        if (this.fromNcClosure) {
            $log.info('Nonconformance Onclick: fromNcClosure');
            // TODO  (nonconformanceListDto, taskPlanComplete)
            this.navigateToClosure(null, null);
        }
        if (this.fromNcCreate) {
            $log.info('Nonconformance Onclick: fromNcCreate');
            //(ncCreateObj, nonconformanceListDto, ncSerial)
            // todo possibly add in the nonconformanceListDto
            this.navigateToCreate(this.ncCreateObj, null, null, null);
        }
        if (this.fromNcSerialNumberList) {
            $log.info('Nonconformance Onclick: fromNcSerialNumberList');
            if (this.ncCreateObj) {
                // todo possibly add in the nonconformanceListDto
                this.navigateToCreate(this.ncCreateObj, null, null, null);
            }
            if (this.nonconformCloseResponseDto) {
                this.navigateToClosure(null, null);
            }
        }
    }
}


export default NcHeaderController;
