// LINT_TAG C06947B62AB2244A13B71D12FA0314575063CD6AD95DA1538C47711AD5E6E6B7
'use strict';
import masterDataController from '../masterData.controller';
import $log from 'hlog';

class mdRoutingController extends masterDataController {
    constructor ( dataService, mdroutingdomain, mdroutingservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'mdRouting', dataService, mdroutingdomain, mdroutingservice,$state, $stateParams, $q, $scope, $timeout );
        this.domain = mdroutingdomain;
        this.Scope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingService = mdroutingservice;
        this.vari = this.dataService.returnLanguage();

        this.continueModelGen = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "mdRouting tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if ( this.userData.menuAccessMap.SFEtsWORouting834.accessType == "V" || !this.userData.menuAccessMap.SFEtsWORouting834.accessType ) {
            this.domain.screenIsViewOnly = true;
            if ( !this.userData.menuAccessMap.SFEtsWORouting834 ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
                this.$state.go( 'error', { "data": this.warningMessage } );
            } else if ( this.userData.menuAccessMap.SFEtsWORouting834.accessType == "V" ) {
            }
        }
    }

    getRouteCodeData(routeData,onClick){
        let params = {
            businessUnit: this.userData.businessUnit,
            routeCode: routeData.routeCode,
            routeRev: routeData.routeRev,
            rStatus: this.domain.active ? "A" : "I"
        }
         this.dataService.getRoutingData(params)
             .then(data => {
                 $log.info('routingList: ', data);
                 if (data.data.message) {
                     this.warningMessage = data.data.message;
                     angular.element('#generalRoutingWarningModal').modal('show');
                 }
                 else{
                     this.domain.routingData = data.data;
                     if(onClick){
                        this.navigateToRouteTab();
                     }else{
                        this.Scope.$broadcast('ROUTING_CHANGED'); 
                     }
                     
                 }
             });
    }

    navigateToListTab(){
        this.$state.go('app.masterdata.mdrouting.mdroutinglist'); 
    }

    navigateToRouteTab(){
        this.$state.go('app.masterdata.mdrouting.mdroutingroute'); 
    }

    //navigation
    prevRecord() {
        if (this.domain.routingList && this.domain.routingList.length > 1 && this.domain.selectedRoutingIndex > 0) {
            this.domain.selectedRoutingIndex--;
            this.domain.selectedRouting = this.domain.routingList[this.domain.selectedRoutingIndex]
            this.getRouteCodeData(this.domain.selectedRouting) 
        }
    }

    nextRecord() {
        if (this.domain.routingList && this.domain.routingList.length > 1 && this.domain.selectedRoutingIndex < this.domain.routingList.length - 1) {
            this.domain.selectedRoutingIndex++;
            this.domain.selectedRouting = this.domain.routingList[this.domain.selectedRoutingIndex]
            this.getRouteCodeData(this.domain.selectedRouting) 
        }

    }

    firstRecord() {
        if (this.domain.routingList && this.domain.routingList.length > 1) {
            this.domain.selectedRoutingIndex = 0;
            this.domain.selectedRouting = this.domain.routingList[this.domain.selectedRoutingIndex]
            this.getRouteCodeData(this.domain.selectedRouting) 
        }

    }

    lastRecord() {
        if (this.domain.routingList && this.domain.routingList.length > 1) {
            this.domain.selectedRoutingIndex = this.domain.routingList.length - 1;
            this.domain.selectedRouting = this.domain.routingList[this.domain.selectedRoutingIndex]
            this.getRouteCodeData(this.domain.selectedRouting) 
        }
    }

    allowFirst() {
        let result = (this.domain.selectedRoutingIndex > 0 ? true : false);
        if(this.domain.recordEdited == true){
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedRoutingIndex > 0 ? true : false);
        if(this.domain.recordEdited == true){
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.routingList ) {
            result = (this.domain.selectedRoutingIndex < (this.domain.routingList.length - 1) ? true : false);
            if(this.domain.recordEdited == true){
                result = false;
            }
        } 
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.routingList ) {
            result = (this.domain.selectedRoutingIndex < (this.domain.routingList.length - 1) ? true : false);
            if(this.domain.recordEdited == true){
                result = false;
            }
        } 
        return result;
    }

    allowCreate(){
        let result = true;
        if(this.domain.recordEdited == true || this.domain.active == false){
            result = false;
        }
        return result;
    }

    allowDelete(){
        let result = true;
        if(this.domain.recordEdited == true || this.domain.active == false){
            result = false;
        }
        return result;
    }

    allowCopy(){
        let result = false;
        if(this.domain.recordEdited != true && this.domain.routingData && this.domain.routingData.routeCode && this.domain.active != false){
            result = true;
        }
        return result;
    }

    copyRouting(){
        this.domain.selectedRouting = null;
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.routingData.routeCode.routeRev = 1;
        this.domain.routingData.routeCode.whoModified = this.userData.loginId;
        this.domain.routingData.routeCode.routingSequenceId = 0;
        this.domain.routingData.routeCode.routeCode = "";
        this.Scope.$broadcast('ROUTING_CREATE');
    }

    createRouting(){
        this.domain.selectedRouting = null;
        this.domain.routingData = [];
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.routingData.routeCode = {
            routeRev: 1,
            whoModified: this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            workOrder: "N/A",
            supersedePrev: "F",
            routingSequenceId: 0,
            routeType: "S",
            routeReleased: "T",
            routeNumber: 1,
        }

        this.Scope.$broadcast('ROUTING_CREATE');
    }

    requestSave(){
        this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
        this.continueModelGen = this.saveRouting;
        angular.element('#yesRoutingWarningModal').modal('show');
    }

    requestDelete(){
        this.warningMessage = this.vari[0].DELETE_ROUTING;
        this.continueModelGen = this.deleteRouting;
        angular.element('#yesRoutingWarningModal').modal('show');
    }

    modelYes(){
        this.continueModelGen();
    }


    saveRouting(){
        this.Scope.$broadcast('ROUTING_SAVE');
    }

    deleteRouting(){
        let params = {
            businessUnit: this.userData.businessUnit,
            routeCode: this.domain.selectedRouting.routeCode,
            routeRev: this.domain.selectedRouting.routeRev,
        }
         this.dataService.deleteRoutingData(params)
             .then(data => {
                 $log.info('routingList: ', data);
                 if (data.data.message) {
                     this.warningMessage = data.data.message;
                     angular.element('#generalRoutingWarningModal').modal('show');
                 }
                 else{
                    this.domain.routingList.splice(this.domain.selectedRoutingIndex,1);
                    this.domain.selectedRouting = null;
                    this.domain.selectedRoutingIndex = null;
                    this.domain.routingData = [];
                    this.navigateToListTab();
                 }
             });
    }

    cancelRouting(){
        this.domain.recordEdited = false;
        this.domain.selectedRouting = this.domain.routingList[this.domain.selectedRoutingIndex];
        this.getRouteCodeData(this.domain.selectedRouting);
    }

}

export default mdRoutingController;
