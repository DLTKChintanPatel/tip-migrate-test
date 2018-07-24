'use strict';
import sfeWorkInstruction from '../sfeWorkInstruction.controller';
import $log from 'hlog';

class sfeWorkInstructionQueryController extends sfeWorkInstruction {
    constructor ( dataService, shopfloorexecutiondomain, sfeWorkInstructionQueryservice, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super(dataService, shopfloorexecutiondomain, sfeWorkInstructionQueryservice, $state, $stateParams, $q, $scope, $timeout);
        
        this.domain = shopfloorexecutiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if(!this.domain.workInstructions || !this.domain.workInstructions.queryType){
            this.domain.workInstructions.queryType = "routing"; 
        }

        this.queryData = [];

        

    }

    updateQueryData(){
        this.queryData = [];
    }

    queryRouting(){
        this.domain.workInstructions = [];
        this.domain.workInstructions.queryType = "routing"; 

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
            rStatus: "A" ,
        }
        this.dataService.getRoutingList(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalWorkInstructionQueryWarningModal').modal('show');
                }
                else{
                    this.domain.workInstructions.routingList = data.data.routeList;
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

export default sfeWorkInstructionQueryController;