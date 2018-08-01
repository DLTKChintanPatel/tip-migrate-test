// LINT_TAG 351C2A3D6FA6037846E815C63D6056742048D858C5A192E24E621D5CB7A8F35D
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeInstructionsController extends ShopFloorExecutionController {
    constructor ( sfeInstructionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService ) {
        super( 'sfeInstructions', dataService, shopfloorexecutiondomain, sfeInstructionsService, $state, $stateParams, $q, $scope, $timeout, tcDetailService );

        this.instructionService = sfeInstructionsService;

        this.instructionImage = null;
        this.memoText = null;

        this.zoom = 1;

        this.currentIndex = 0;

        this.domain.tab = 'INST';

        this.instructionData = null;
        this.domain.fullScreenDisable = false;
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function ( event, arg ) {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        } );

        $scope.$on( 'LOAD_OPERATIONS', function ( event, arg ) {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        } );

        if ( !this.vari ) {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
            } );
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "sfe opNotes tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.activate();
    }

    activate () {
        $( "#sfeInstructionImageDiv" ).draggable( {
            "handle": 'img',
        } );

        if ( this.domain.getSfeInstructionData() ) {
            this.instructionData = this.domain.getSfeInstructionData();
            this.setSpecificInstructions();
            this.setInstructionHeader();
        } else {
            this.getSpecificInstructions();
        }

        this.showSideBar();
    }

    getSpecificInstructions () {
        $log.info( "getSpecificInstructions enter" );
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord ) {
            let request = {
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "partNumber":    this.domain.selectedWorkOrderData.partNumber,
                "partRevision":  this.domain.selectedWorkOrderData.partRevision,
                "workOrder":     this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "subStepOrder":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "businessUnit":  this.userData.businessUnit
            };

            this.instructionService.getSFEInstructionData( request )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        self.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.instructionData = data;
                        this.domain.setSfeInstructionData( data );
                        this.setSpecificInstructions();
                        this.setInstructionHeader();
                    }
                } );
        }
    }

    setSpecificInstructions () {
        if ( this.instructionData.instructionData.length > 0 ) {
            let thisInstruction = this.instructionData.instructionData[this.currentIndex];
            if ( thisInstruction.attatchment ) {
                this.instructionImage = thisInstruction.attatchment.attachment;
            } else {
                this.instructionImage = null;
            }

            this.memoText = thisInstruction.memoText;
            $( "#instructionsMemo" ).html( this.memoText );
            this.instructionAttachSettings.attachmentGrp = thisInstruction.attachmentGrp;
            this.instructionAttachSettings.businessUnit = thisInstruction.attachmentGrpBusinessUnit;
            this.zoom = 1;
            $( '#sfeImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        } else {
            this.instructionImage = null;
            this.memoText = null;
            $( "#instructionsMemo" ).html( "" );
            this.instructionAttachSettings.attachmentGrp = 0;
        }

        if ( this.instructionImage == null ) {
            if ( angular.element( "#sfeImageDiv" ).is( ":visible" ) ) {
                this.toggleImage();
            }
        } else {
            if ( angular.element( "#sfeImageDiv" ).is( ":hidden" ) ) {
                this.toggleImage();
            }
        }
    }

    toggleImage () {
        if ( this.instructionImage != null ) {
            angular.element( "#sfeImageDiv" ).toggle();
            if ( angular.element( "#sfeImageDiv" ).is( ":visible" ) ) {
                angular.element( "#instructionsMemo" ).css( 'height', '150px' );
            } else {
                angular.element( "#instructionsMemo" ).css( 'height', '600px' );
            }
        } else {
            angular.element( "#sfeImageDiv" ).hide();
            angular.element( "#instructionsMemo" ).css( 'height', '600px' );
        }
    }

    setInstructionHeader () {
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord ) {
            this.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            this.stepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            this.subStepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.mfgComplete = this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg;
            this.acceptedQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyAccepted;
            this.ncrQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyNcr;
            this.scrapQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyScrap;
        }
    }

    firstSpec () {
        this.currentIndex = 0;
        this.setSpecificInstructions();
    }

    prevSpec () {
        if ( this.currentIndex > 0 ) {
            this.currentIndex--;
            this.setSpecificInstructions();
        }
    }

    nextSpec () {
        if ( this.currentIndex < this.instructionData.instructionData.length - 1 ) {
            this.currentIndex++;
            this.setSpecificInstructions();
        }
    }

    lastSpec () {
        this.currentIndex = this.instructionData.instructionData.length - 1;
        this.setSpecificInstructions();
    }

    zoomIn () {
        this.zoom++;
        $( '#sfeImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#sfeImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

    modalShowImage () {
        angular.element( "#sfeMemotext" ).hide();
        angular.element( "#sfeModalImage" ).show();
    }

    modalShowText () {
        angular.element( "#sfeModalImage" ).hide();
        angular.element( "#sfeMemotext" ).show();
    }
}

export default SfeInstructionsController;