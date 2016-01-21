'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController {
    constructor(name, dataService, $state, $q) {
        super(name, dataService, $state, $q);

        $log.info('NonConformanceController Constructor for[', name, ']');

        this.navigateToClosure = (ncList, taskPlanComplete, nonconformCloseResponseDto) => {
            $log.info('navigateToClosure: ncList, taskPlanComplete', [ncList, taskPlanComplete]);
            this.$state.go('app.nonconformance.ncclosure', { ncList: ncList, taskPlanComplete: taskPlanComplete, nonconformCloseResponseDto: nonconformCloseResponseDto });
        };
        this.navigateToCreate = (ncCreateObj, ncList, ncSerial) => {
            var params = { ncCreateObj: ncCreateObj, ncParam: ncList, ncSerial: ncSerial };
            $log.info('navigateToCreate', [ncCreateObj, ncList, ncSerial]);
            this.$state.go('app.nonconformance.nccreate', params);
        };
        this.navigateToHeader = (nonconformCloseResponseDto) => {
            $log.info('navigateToHeader', nonconformCloseResponseDto);
            this.$state.go('app.nonconformance.ncheader', { nonconformCloseResponseDto: nonconformCloseResponseDto });
        };
        this.navigateToList = (data) => {
            $log.info('navigateToList', data);
            this.$state.go('app.nonconformance.nclist', { data: data });
        };
        this.navigateToReassign = (data) => {
            $log.info('navigateToReassign', data);
            this.$state.go('app.nonconformance.ncreassign', { data: data });
        };
        this.navigateToSecurityGroupLoginId = (data) => {
            $log.info('navigateToSecurityGroupLoginId', data);
            this.$state.go('app.nonconformance.ncsecuritygrouploginid', { data: data });
        };
        this.navigateToSerialNumberList = (data) => {
            $log.info('navigateToSerialNumberList', data);
            this.$state.go('app.nonconformance.ncserialnumberlist', { data: data });
        };
        this.navigateToSerialNumbersAllocateCreate = (data) => {
            $log.info('navigateToSerialNumbersAllocateCreate', data);
            this.$state.go('app.nonconformance.ncserialnumbersallocatecreate', { data: data });
        };
        this.navigateToSerialNumbersAssign = (data) => {
            $log.info('navigateToSerialNumbersAssign', data);
            this.$state.go('app.nonconformance.ncserialnumbersassign', { data: data });
        };
        this.navigateToTaskPlan = (nonconformCloseResponseDto, ncList) => {
            var param = { nonconformCloseResponseDto: nonconformCloseResponseDto, ncList: ncList };
            $log.info('navigateToTaskPlan', param);
            this.$state.go('app.nonconformance.nctaskplan', param);
        };
    }
}

export default NonConformanceController;
