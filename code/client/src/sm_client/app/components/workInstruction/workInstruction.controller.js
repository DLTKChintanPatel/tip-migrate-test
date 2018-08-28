// LINT_TAG 9EA1322943B3F4138B65F82ACFB42399FB0CC8843EDEBE88F36E132B77186EAB
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openWorkOrderFindForm } from '../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';

class WorkInstructionController extends ComponentController {
    constructor ( dataService, workinstructiondomain, workInstructionService, $state, $stateParams, $q, $scope, $timeout, tcDetailService ) {
        super( 'workInstruction', dataService, $state, $q, $scope );

        this.dataService = dataService;
        this.domain = workinstructiondomain;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.workOrderMRUValues = [];
        this.routeCodeMRUValues = [];
        this.partNumberMRUValues = [];
        this.scope = $scope;

        if ( !this.domain.workInstructions ) {
            this.domain.workInstructions = {};
            this.domain.workInstructions.header = {};
            this.clearSpecificInstructionDomain();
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
        // this.domain.workInstructions.header = {};
        switch( this.domain.workInstructions.queryType ) {
            case "routing":
                if ( this.domain.workInstructions.selectedRouting ) {
                    this.domain.workInstructions.header.routeCode = this.domain.workInstructions.selectedRouting.routeCode;
                    this.domain.workInstructions.header.partRevision = this.domain.workInstructions.selectedRouting.partRevision;
                    this.domain.workInstructions.header.partNumber = this.domain.workInstructions.selectedRouting.partNumber;
                    this.domain.workInstructions.header.routingNumber = this.domain.workInstructions.selectedRouting.routeNumber;
                }
                break;
            case "workOrder":
                if ( this.domain.workInstructions.selectedWo ) {
                    this.domain.workInstructions.header.workOrder = this.domain.workInstructions.selectedWo.workOrder;
                    this.domain.workInstructions.header.partNumber = this.domain.workInstructions.selectedWo.partNumber;
                    this.domain.workInstructions.header.partRevision = this.domain.workInstructions.selectedWo.partRevision;
                }
                break;
            default:
                $log.info( "We somehow have not picked a queryType.")
                break;
        }
    }

    navigateToListTab () {
        this.$state.go( 'app.workinstruction.workinstructionlist' );
    }

    navigateToOpStepTab () {
        // this.$state.go( 'app.workinstruction.workinstructionsteprelation');
        this.$state.go('app.workinstruction.workinstructionsteprelation', {}, { "reload": 'app.workinstruction.workinstructionsteprelation' });
    }

    navigateToSpecificInstructionTab () {
        this.$state.go( 'app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionslist' );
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
            "routeRev":     req.routeRev,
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
                    // this.navigateToOpStepTab();
                }
            } );
    }

    clearSpecificInstructionDomain () {
        this.domain.workInstructions.specificInstructionsIndex = 0;
        this.domain.workInstructions.specificInstructions = [];
        this.domain.workInstructions.specificInstructionsHeader = {};
        this.domain.workInstructions.specificInstructionsText = "";
        this.domain.workInstructions.specificInstructionsHeaderText = "";
    }

    getSpecificInstructionList ( selectedWo, selectedOpStep ) {
        this.clearSpecificInstructionDomain();
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "operationCode": selectedOpStep.operationCode,
            "partNumber":    selectedWo ? selectedWo.partNumber : null,
            "partRevision":  selectedWo ? selectedWo.partRevision : null,
            "workOrder":     selectedWo ? selectedWo.workOrder : null,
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
                    this.navigateToSpecificInstructionTab();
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
            this.pnQueryRouteCode = this.domain.workInstructions.header.routeCode;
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
            this.domain.workInstructions.selectedRouting.routeCode = row.routeCode;
            this.setHeader();
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if ( rows && rows.length > 0 ) {
            this.domain.workInstructions.selectedRouting.partNumber = rows[0].partNumber;
            this.domain.workInstructions.selectedRouting.partRevision = rows[0].partRevision
            this.setHeader();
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
            "partRevision": angular.copy( this.domain.workInstructions.header.partRevision ),
        };
        this.queryData = [];
        this.dataObject = [];
        // this.domain.workInstructions = {};
        // this.domain.workInstructions.header = {};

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
                    this.navigateToOpStepTab();
                    // this.scope.$broadcast('REFRESHED_SPECIFIC_INSTRUCTION_LIST');
                    // this.navigateToSpecificInstructionTab();
                }
            } );
    }
}

export default WorkInstructionController;