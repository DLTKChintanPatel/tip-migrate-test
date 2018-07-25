'use strict';
import mdRoutingController from '../mdRouting.controller';
import $log from 'hlog';

class mdRoutingQueryController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingQueryservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, mdroutingdomain, mdroutingQueryservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = mdroutingdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingQueryService = mdroutingQueryservice;
        this.vari = this.dataService.returnLanguage();
        this.queryData = [];
        this.active = true;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;

        $scope.$on('ROUTING_CREATE', function(event,arg){
            self.navigateToRouteTab();
        });

    }

    queryRouting(){
        this.domain.selectedRouting = null;
        let params = {
            businessUnit: this.userData.businessUnit,
            routeCode: this.queryData.routeCode ,
            description: this.queryData.description ,
            routingNumber: this.queryData.routingNumber ,
            routingReleased: this.queryData.routingReleased ,
            routeRev: this.queryData.routeRev ,
            mrpRevision: this.queryData.mrpRevision ,
            alternate: this.queryData.alternate ,
            hostOrganization: this.queryData.hostOrganization ,
            orgRouteCode: this.queryData.orgRouteCode ,
            ncNumber: this.queryData.ncNumber ,
            dateRevised: this.queryData.dateRevised ,
            whoModified: this.queryData.whoModifiedwhoModified ,
            routingType: this.queryData.routingType ,
            operationCode: this.queryData.operationCode ,
            workCenter: this.queryData.workCenter ,
            departmentCode: this.queryData.departmentCode ,
            processCode: this.queryData.processCode ,
            toolNumber: this.queryData.toolNumber ,
            skillLevel: this.queryData.skillLevel ,
            rStatus: (this.active == true ? "A" : "I"),
        }
        this.dataService.getRoutingList(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                }
                else{
                    this.domain.routingList = data.data.routeList;
                    this.domain.active = this.active;
                    this.navigateToListTab();
                }
            });
    }

    clearRouting(){
        this.queryData = [];
        this.queryRouteType = [];
    }

    queryRouteTypeChange(type){
        if(type == 'primary'){
            this.queryRouteType.standard = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if(this.queryRouteType.primary == true){
              this.queryData.routeType = "P";  
            }else{
                this.queryRouteType.primary = null;
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }   
        }else if(type == 'standard'){
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if(this.queryRouteType.standard == true){
                this.queryData.routeType = "S";  
            }else{
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }  
        }else if(type == 'rework'){
            this.queryRouteType.primary = false;
            this.queryRouteType.standard = false;
            this.queryRouteType.other = false;
            if(this.queryRouteType.rework == true){
                this.queryData.routeType = "R";  
            }else{
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }  
        }else if(type == 'other'){
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.standard = false;
            if(this.queryRouteType.other == true){
                this.queryData.routeType = "O";  
            }else{
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }  
        }else{
            this.queryRouteType = null;
            this.queryData.routeType = null;
        }
    }

}

export default mdRoutingQueryController;