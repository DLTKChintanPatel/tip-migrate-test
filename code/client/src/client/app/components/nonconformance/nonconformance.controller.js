'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController {
    constructor(name, dataService, $state, $q) {
        super(name, dataService, $state, $q);

        $log.info('NonConformanceController Constructor for[', name, ']');

        this.navigateToClosure = (nonconformanceListDto, taskPlanComplete) => {
            $log.info('navigateToClosure: nonconformanceListDto, taskPlanComplete', [nonconformanceListDto, taskPlanComplete]);
            this.$state.go('app.nonconformance.ncclosure', { nonconformanceListDto: nonconformanceListDto, taskPlanComplete: taskPlanComplete });
        };
        this.navigateToCreate = (ncCreateObj, nonconformanceListDto, ncSerial) => {
            var params = { ncCreateObj: ncCreateObj, nonconformanceListDto: nonconformanceListDto, ncSerial: ncSerial };
            $log.info('navigateToCreate', [ncCreateObj, nonconformanceListDto, ncSerial]);
            this.$state.go('app.nonconformance.nccreate', params);
        };
        this.navigateToHeader = (nonconformCloseResponseDto, ncCreateObj) => {
            $log.info('navigateToHeader', nonconformCloseResponseDto);
            this.$state.go('app.nonconformance.ncheader', { nonconformCloseResponseDto: nonconformCloseResponseDto, ncCreateObj: ncCreateObj });
        };
        this.navigateToList = (data) => {
            $log.info('navigateToList', data);
            this.$state.go('app.nonconformance.nclist', { data: data });
        };
        this.navigateBackToIP = (data) => {
            $log.info('navigateBackToIP', data);
            this.$state.go('app.ipinspection.ipinspectionlist', { data: data });
        };
        this.navigateToReassign = (data) => {
            $log.info('navigateToReassign', data);
            this.$state.go('app.nonconformance.ncreassign', { data: data });
        };
        this.navigateToSecurityGroupLoginId = (data) => {
            $log.info('navigateToSecurityGroupLoginId', data);
            this.$state.go('app.nonconformance.ncsecuritygrouploginid', { data: data });
        };
        this.navigateToSerialNumberList = (serialNumbers, ncStatus, ncCreateObj) => {
            $log.info('navigateToSerialNumberList', [serialNumbers, ncStatus, ncCreateObj]);
            //if (!serialNumbers || !ncStatus || !ncCreateObj)debugger;
            this.$state.go('app.nonconformance.ncserialnumberlist', { serialNumbers: serialNumbers, ncStatus: ncStatus, ncCreateObj: ncCreateObj });
        };
        this.navigateToSerialNumbersAllocateCreate = (data) => {
            $log.info('navigateToSerialNumbersAllocateCreate', data);
            this.$state.go('app.nonconformance.ncserialnumbersallocatecreate', { data: data });
        };
        this.navigateToSerialNumbersAssign = (data) => {
            $log.info('navigateToSerialNumbersAssign', data);
            this.$state.go('app.nonconformance.ncserialnumbersassign', { data: data });
        };
        this.navigateToTaskPlan = (nonconformCloseResponseDto, nonconformanceListDto) => {
            var param = { nonconformCloseResponseDto: nonconformCloseResponseDto, nonconformanceListDto: nonconformanceListDto };
            $log.info('navigateToTaskPlan', param);
            this.$state.go('app.nonconformance.nctaskplan', param);
        };
    }
}

export default NonConformanceController;
