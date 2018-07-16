'use strict';
import mdRoutingController from '../mdRouting.controller';
import $log from 'hlog';

class mdRoutingRouteController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingRouteservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, mdroutingdomain, mdroutingRouteservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = mdroutingdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingRouteService = mdroutingRouteservice;
        this.vari = this.dataService.returnLanguage();

        this.routeCode = this.domain.routingData.routeCode;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;
        $scope.$on('ROUTING_CHANGED', function(event,arg){
            self.routeCode = self.domain.routingData.routeCode;
        });

        $scope.$on('ROUTING_CREATE', function(event,arg){
            self.routeCode = self.domain.routingData.routeCode;
        });

        $scope.$on('ROUTING_SAVE', function(event,arg){
            self.saveRecord();
        });

    }

    startedEditing(){
        this.domain.recordEdited = true; 
        this.domain.isNew = false;
    }

    saveRecord(){
        let params = {
            businessUnit: this.userData.businessUnit,
            isNew: this.domain.newRecord,
            routeCode: this.routeCode,
            operationSteps: this.domain.routingData.operationSteps,
        }
        //params.routeCode.routeReleased = (params.routeCode.routeReleased == true ? "T" : "F");
        this.dataService.saveUpdateRouting(params)
        .then(data => {
            $log.info('routingList: ', data);
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#generalRoutingWarningModal').modal('show');
            }
            else{
                if(this.domain.newRecord == true){
                    this.domain.routingList.push(data.data.routeCode);
                    this.domain.selectedRouting = data.data.routeCode;
                    this.domain.selectedRoutingIndex = (this.domain.routingList.length - 1);
                }else{
                    this.domain.routingList[this.domain.selectedRoutingIndex] = data.data.routeCode;
                    this.domain.selectedRouting = data.data.routeCode;
                }
                this.domain.routingData = data.data;
                this.routeCode = data.data.routeCode;
                //this.routeCode.routeReleased = data.data.routeCode.routeReleased == "T" ? true : false;
                this.domain.newRecord = false;
                this.domain.recordEdited = false; 
            }
        });
    }

}

export default mdRoutingRouteController;