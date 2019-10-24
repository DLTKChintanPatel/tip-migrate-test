// LINT_TAG 47BAED1258FC96F8255B7BCC323215AA5C8DDD95F793EFE020C6522308F2341F
'use strict';
import $log                         from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeInstructionsController extends ShopFloorExecutionController {
    constructor ( sfeInstructionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService ) {
        super( 'sfeInstructions', dataService, shopfloorexecutiondomain, sfeInstructionsService, $state, $stateParams, $q, $scope, $timeout, tcDetailService );

        this.instructionService = sfeInstructionsService;

        this.instructionImage = [];
        this.memoText = null;
        this.memoHeight = 250;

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
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function ( event, arg ) {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        } );

        $scope.$on( 'SFE_RECORD_CHANGED', function ( event, arg ) {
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
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
            && this.domain.current.gridData[this.domain.current.recordIndex] &&
            (this.domain.current.gridData[this.domain.current.recordIndex].manufacturingPlanRequired != "T"
            || (this.domain.current.gridData[this.domain.current.recordIndex].planNumber
                && this.domain.current.gridData[this.domain.current.recordIndex].planRevision))) {
            let request = {
                "operationCode":        this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "partNumber":           this.domain.selectedWorkOrderData.partNumber,
                "partRevision":         this.domain.selectedWorkOrderData.partRevision,
                "workOrder":            this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "stepOrder":            this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "subStepOrder":         this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "routeCode":            this.domain.selectedWorkOrderData.templateRouteCodeUsed,
                "routeNumber":          this.domain.selectedWorkOrderData.templateRouteNumberUsed,
                "businessUnit":         this.userData.businessUnit,
                'planNumber':           this.domain.current.gridData[this.domain.current.recordIndex].planNumber ? this.domain.current.gridData[this.domain.current.recordIndex].planNumber : null,
                'planRevision':         this.domain.current.gridData[this.domain.current.recordIndex].planRevision ? this.domain.current.gridData[this.domain.current.recordIndex].planRevision : null,
                'isFromSFEInstruction': true
            };

            this.instructionService.getSFEInstructionData( request )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        // this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.instructionData = data;
                        if (this.instructionData.instructionData.length > 1) {
                            this.currentIndex = -1;
                        } else {
                            this.currentIndex = 0;
                        }
                        this.domain.setSfeInstructionData( data );
                        this.setSpecificInstructions();
                    }
                } );
            this.setInstructionHeader();
        }
    }

    setSpecificInstructions() {
        this.instructionImage = [];
        this.memoText = "";
        //$("#instructionsMemo").html("");
        $("#instructionsMemo").css("height", 200);
        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrpList = 0;

        if (this.instructionData.instructionData.length > 0) {
            if (this.currentIndex == -1) {
                this.memoText = this.instructionData.instructionConcatenated.memoText;
                this.instructionImage = this.instructionData.instructionConcatenated.visableAttatchment;
                this.instructionAttachSettings.attachmentGrp = 0;
                this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
                this.instructionAttachSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp.concat(this.instructionData.nonViewableAttachments);
                //$("#instructionsMemo").html(this.memoText);
                $("#panelTest").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                $("#ShopFloorSplitter").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                if (this.instructionData.instructionConcatenated.visableAttatchment.length == 0) {
                    // $("#instructionsMemo").css("height", 735);
                    this.memoHeight = 735;
                    // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
                    $("#panelTest").css("height", 820);
                    $("#ShopFloorSplitter").css("height", 820);
                }
            } else {
                let thisInstruction = this.instructionData.instructionData[this.currentIndex];
                if (thisInstruction) {
                    if (thisInstruction.attatchment) {
                        this.instructionImage.push(thisInstruction.attatchment);
                    } else {
                        // $("#instructionsMemo").css("height", 735);
                        this.memoHeight = 735;
                        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
                    }
                    this.memoText = thisInstruction.memoText;
                    //$("#instructionsMemo").html(this.memoText);
                    this.instructionAttachSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp.concat(this.instructionData.nonViewableAttachments);
                    this.instructionAttachSettings.attachmentGrp = 0;
                    this.instructionAttachSettings.businessUnit = thisInstruction.attachmentGrpBusinessUnit;
                    $("#panelTest").css("height", 820);
                    $("#ShopFloorSplitter").css("height", 820);
                }
            }
        } else {
            $("#panelTest").css("height", 820);
            $("#ShopFloorSplitter").css("height", 820);
            // $("#instructionsMemo").css("height", 735);
            this.memoHeight = 735;
            // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        }
    }

    // toggleImage () {
    //     if ( this.instructionImage != null ) {
    //         angular.element( "#sfeImageDiv" ).toggle();
    //         if ( angular.element( "#sfeImageDiv" ).is( ":visible" ) ) {
    //             angular.element( "#instructionsMemo" ).css( 'height', '150px' );
    //         } else {
    //             angular.element( "#instructionsMemo" ).css( 'height', '600px' );
    //         }
    //     } else {
    //         angular.element( "#sfeImageDiv" ).hide();
    //         angular.element( "#instructionsMemo" ).css( 'height', '600px' );
    //     }
    // }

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
        if (this.instructionData.instructionData.length > 1) {
            this.currentIndex = -1;
        } else {
            this.currentIndex = 0;
        }
        this.setSpecificInstructions();
    }

    prevSpec () {
        if (this.instructionData.instructionData.length > 1) {
            if ( this.currentIndex > -1 ) {
                this.currentIndex--;
            }
        } else {
            if ( this.currentIndex > 0 ) {
                this.currentIndex--;
            }
        }
        this.setSpecificInstructions();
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

    firstSpecDisable() {
        var ok = false;
        if (this.instructionData && this.instructionData.instructionData.length > 1) {
            if (this.currentIndex == -1) {
                ok = true;
            }
        } else {
            if (this.currentIndex == 0) {
                ok = true;
            }
        }
        if (!this.instructionData) {
            ok = true;
        }
        return ok;
    }

    nextSpecDisable() {
        var ok = false;
        if (this.instructionData && this.currentIndex == this.instructionData.instructionData.length - 1) {
            ok = true;
        }
        if (!this.instructionData) {
            ok = true;
        }
        if (this.instructionData && this.instructionData.instructionData.length == 0) {
            ok = true;
        }
        return ok;
    }

    getEditorConfigInsMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = this.memoHeight;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default SfeInstructionsController;
