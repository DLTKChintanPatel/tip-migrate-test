'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController{
    constructor(name, dataService, $state, $q, domain) {
        super(name, dataService, $state, $q);
        this.domainNonconformance = domain;
        $log.info("NonConformanceController Constructor for[",name,"]");

        this.navigateToClosure=(data) => {
            $log.info("navigateToClosure", data );
            this.$state.go("app.nonconformance.ncclosure", { data: data });
        }
        this.navigateToCreate=(ncCreateObj, ncList, ncSerial) => {
            debugger;
            var params = {ncCreateObj : ncCreateObj, ncList: ncList, ncSerial: ncSerial}
            $log.info("navigateToCreate", [ncCreateObj, ncList, ncSerial]);
            this.$state.go("app.nonconformance.nccreate", params);
        }
        this.navigateToHeader=(data) => {
            $log.info("navigateToHeader", data );
            this.$state.go("app.nonconformance.ncheader", { data: data });
        }
        this.navigateToList=(data) => {
            $log.info("navigateToList", data );
            this.$state.go("app.nonconformance.nclist", { data: data });
        }
        this.navigateToReassign=(data) => {
            $log.info("navigateToReassign", data );
            this.$state.go("app.nonconformance.ncreassign", { data: data });
        }
        this.navigateToSecurityGroupLoginId=(data) => {
            $log.info("navigateToSecurityGroupLoginId", data );
            this.$state.go("app.nonconformance.ncsecuritygrouploginid", { data: data });
        }
        this.navigateToSerialNumberList=(data) => {
            $log.info("navigateToSerialNumberList", data );
            this.$state.go("app.nonconformance.ncserialnumberlist", { data: data });
        }
        this.navigateToSerialNumbersAllocateCreate=(data) => {
            $log.info("navigateToSerialNumbersAllocateCreate", data );
            this.$state.go("app.nonconformance.ncserialnumbersallocatecreate", { data: data });
        }
        this.navigateToSerialNumbersAssign=(data) => {
            $log.info("navigateToSerialNumbersAssign", data );
            this.$state.go("app.nonconformance.ncserialnumbersassign", { data: data });
        }
        this.navigateToTaskPlan=(data) => {
            $log.info("navigateToTaskPlan", data );
            this.$state.go("app.nonconformance.nctaskplan", { data: data });
        }
    }
}

export default NonConformanceController;
