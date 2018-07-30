// LINT_TAG 9DE981105A78A3C418CB61B67FBABF12C215499D48853651F19B84C443E2E783
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class SfeWorkInstructionController extends ShopFloorExecutionController {
    constructor ( dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService ) {
        super( 'sfeWorkInstruction', dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService );

        this.dataService = dataService;
        this.domain = shopfloorexecutiondomain;
        this.workOrderMRUValues = [];
        this.routeCodeMRUValues = [];
        this.partNumberMRUValues = [];
        this.header = {
            "workOrder":  "",
            "routeCode":  "",
            "partNumber": ""
        };
        this.scope = $scope;
        this.domain.showSfeHeader = false;

        if ( !this.domain.workInstructions ) {
            this.domain.workInstructions = [];
        }

        this.activate();

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function () {
            self.activate();
        } );
    }

    activate () {
        this.workOrderMRUValues = this.dataService.getMRUList( 'workOrderMRU' );
        this.routeCodeMRUValues = this.dataService.getMRUList( 'routeCodeMRU' );
        this.partNumberMRUValues = this.dataService.getMRUList( 'partNumberMRU' );
    }

    navigateToListTab () {
        this.$state.go( 'app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionlist' );
    }

    navigateToOpStepTab () {
        this.$state.go( 'app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionsteprelation' );
    }

    navigateToSpecificInstructionTab () {
        this.$state.go( 'app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificinstructions.sfeworkinstructionspecificinstructionslist' );
    }

    getRoutingStepRelation ( req ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "routeCode":    req.routeCode,
            "routeRev":     req.routeRev,
        };
        this.dataService.getRoutingStepRelation( params )
            .then( data => {
                $log.info( 'routingStep: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    this.domain.workInstructions.opListGridData = data.data.operationSteps;
                    this.navigateToOpStepTab();
                }
            } );
    }

    getSpecificInstructionList ( req ) {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "operationCode": req.operationCode,
            "partNumber":    req.partNumber,
            "partRevision":  req.partRevision,
            "workOrder":     req.workOrder,
            "stepOrder":     req.stepOrder,
            "stepOrderSub":  req.stepOrderSub,
        };
        this.dataService.getWorkInstructionList( params )
            .then( data => {
                $log.info( 'workInstruction: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    this.domain.workInstructions.specificInstructionList = data.data.specInstructionList;
                    this.scope.$broadcast( 'OP_STEP_CHANGED' );
                    //this.navigateToSpecificInstructionTab();
                }
            } );
    }

    openWorkOrderFindForm () {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this, null, null );
    }

    openRouteCodeFindForm () {
        angular.element( "#routeCodeQuery" ).modal( "show" );
        openRouteCodeFindForm( this );
    }

    openPartNumberFindForm () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }

    selectWorkOrderFind ( row ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        if ( row ) {
            this.header.workOrder = row.workOrder;
        }
    }

    routeCodeFindFormGridClickOK ( row ) {
        angular.element( "#routeCodeQuery" ).modal( "hide" );
        if ( row ) {
            this.header.routeCode = row.routeCode;
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if ( rows && rows.length > 0 ) {
            this.header.partNumber = rows[0].partNumber;
        }
    }
}

export default SfeWorkInstructionController;