// LINT_TAG F0AB86349AB17D6B7BFF1568284D2775BD939A341BC15D1E3AD9632C76CDDD4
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
        this.scope = $scope;
        this.domain.showSfeHeader = false;

        if ( !this.domain.workInstructions ) {
            this.domain.workInstructions = {};
            this.domain.workInstructions.header = {};
        } else {
            this.setHeader();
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

    setHeader () {
        this.domain.workInstructions.header = {};
        switch( this.domain.workInstructions.queryType ) {
            case "routing":
                if ( this.domain.workInstructions.selectedRouting ) {
                    this.domain.workInstructions.header.routeCode = this.domain.workInstructions.selectedRouting.routeCode;
                    this.domain.workInstructions.header.partNumber = this.domain.workInstructions.selectedRouting.partNumber;
                    this.domain.workInstructions.header.routingNumber = this.domain.workInstructions.selectedRouting.routeNumber;
                }
                break;
            case "workOrder":
                if ( this.domain.workInstructions.selectedWo ) {
                    this.domain.workInstructions.header.workOrder = this.domain.workInstructions.selectedWo.workOrder;
                }
                break;
            default:
                $log.info( "We somehow have not picked a queryType.")
                break;
        }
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
                    // this.navigateToOpStepTab();
                }
            } );
    }

    getWoStepRelation ( req ) {
        let params = {
            "workOrder":    req.workOrder,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getWoOpStepRel( params )
            .then( data => {
                $log.info( 'operationList: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    this.domain.workInstructions.opListGridData = data.data.woOpStepList;
                    this.navigateToOpStepTab();
                }
            } );
    }

    getSpecificInstructionList ( selectedWo, selectedOpStep ) {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "operationCode": selectedOpStep.operationCode,
            "partNumber":    selectedWo.partNumber,
            "partRevision":  selectedWo.partRevision,
            "workOrder":     selectedWo.workOrder,
            "stepOrder":     selectedOpStep.stepOrder,
            "stepOrderSub":  selectedOpStep.stepOrderSub,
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
        if ( this.domain.workInstructions.queryType == 'workOrder' ) {
            angular.element( '#WorkOrderFind' ).modal( 'show' );
            openWorkOrderFindForm( this, null, null );
        }
    }

    openRouteCodeFindForm () {
        if ( this.domain.workInstructions.queryType == 'routing' ) {
            angular.element( "#routeCodeQuery" ).modal( "show" );
            openRouteCodeFindForm( this );
        }
    }

    openPartNumberFindForm () {
        if ( this.domain.workInstructions.queryType == 'routing' ) {
            angular.element( '#partNumberQuery' ).modal( 'show' );
            openPartNumberFindForm( this, true );
        }
    }

    selectWorkOrderFind ( row ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        if ( row ) {
            this.domain.workInstructions.header.workOrder = row.workOrder;
        }
    }

    routeCodeFindFormGridClickOK ( row ) {
        angular.element( "#routeCodeQuery" ).modal( "hide" );
        if ( row ) {
            this.domain.workInstructions.header.routeCode = row.routeCode;
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if ( rows && rows.length > 0 ) {
            this.domain.workInstructions.header.partNumber = rows[0].partNumber;
        }
    }

    clear ( type ) {
        this.queryData = [];
        this.dataObject = [];
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = type;
        this.scope.$broadcast( 'WORK_INSTRUCTIONS_CLEARED' );
    }

    refresh ( type ) {
        let header = {
            "routeCode":  angular.copy( this.domain.workInstructions.header.routeCode ),
            "workOrder":  angular.copy( this.domain.workInstructions.header.workOrder ),
            "partNumber": angular.copy( this.domain.workInstructions.header.partNumber ),
        };
        this.queryData = [];
        this.dataObject = [];
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};

        this.domain.workInstructions.queryType = type;
        this.domain.workInstructions.header = header;

        if ( type == "workOrder" ) {
            this.domain.workInstructions.selectedWo = this.domain.workInstructions.header;
        } else {
            this.domain.workInstructions.selectedRouting = this.domain.workInstructions.header;
        }
        header.businessUnit = this.userData.businessUnit;
        this.dataService.getSpecificInstructionQueryResult( header )
            .then( data => {
                $log.info( 'workInstruction: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    this.domain.workInstructions.specificInstructionList = data.data.specificInstructionList;
                    this.navigateToSpecificInstructionTab();
                }
            } );
    }
}

export default SfeWorkInstructionController;