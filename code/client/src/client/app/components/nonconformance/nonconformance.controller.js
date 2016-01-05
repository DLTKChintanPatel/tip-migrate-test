'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController{
    constructor(name, dataService, $state, $q, domain) {
        super(name, dataService, $state, $q);
        this.domainNonconformance = domain;
        $log.info("NonConformanceController Constructor for[",name,"]");

        this.navigateToClosure=(data) => {
            $log.info("navigateToClosure", data);
            this.$state.go("app.nonconformance.ncclosure");
        }
        this.navigateToCreate=(data) => {
            $log.info("navigateToCreate", data);
            this.$state.go("app.nonconformance.nccreate", {ncParam:data});
        }
        this.navigateToHeader=(data) => {
            $log.info("navigateToHeader", data);
            this.$state.go("app.nonconformance.ncheader");
        }
        this.navigateToList=(data) => {
            $log.info("navigateToList", data);
            this.$state.go("app.nonconformance.nclist");
        }
        this.navigateToReassign=(data) => {
            $log.info("navigateToReassign", data);
            this.$state.go("app.nonconformance.ncreassign");
        }
        this.navigateToSecurityGroupLoginId=(data) => {
            $log.info("navigateToSecurityGroupLoginId", data);
            this.$state.go("app.nonconformance.ncsecuritygrouploginid");
        }
        this.navigateToSerialNumberList=(data) => {
            $log.info("navigateToSerialNumberList", data);
            this.$state.go("app.nonconformance.ncserialnumberlist");
        }
        this.navigateToSerialNumbersAllocateCreate=(data) => {
            $log.info("navigateToSerialNumbersAllocateCreate", data);
            this.$state.go("app.nonconformance.ncserialnumbersallocatecreate");
        }
        this.navigateToSerialNumbersAssign=(data) => {
            $log.info("navigateToSerialNumbersAssign", data);
            this.$state.go("app.nonconformance.ncserialnumbersassign");
        }
        this.navigateToTaskPlan=(data) => {
            $log.info("navigateToTaskPlan", data);
            this.$state.go("app.nonconformance.nctaskplan");
        }
    }
}

export default NonConformanceController;
