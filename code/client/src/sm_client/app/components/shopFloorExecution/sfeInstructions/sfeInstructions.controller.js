'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeInstructionsController extends ShopFloorExecutionController {
    constructor(sfeInstructionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeInstructions', dataService, shopfloorexecutiondomain, sfeInstructionsService, $state, $stateParams, $q, $scope, $timeout, $location);
        
        this.instructionService = sfeInstructionsService;

        this.instructionImage = null;
        this.memoText = null;
        
        this.zoom = 1;

        this.currentIndex = 0;

        this.instructionData = null;
        
        this.instructionAttachSettings = {
            isViewOnly: true,
            moduleType: "SN",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.activate();
        var self = this;
        $scope.$on('sfeFullScreenModal', function(event,arg){
            $( "#sfeModalInstructionImageDiv" ).draggable({
                handle: 'img',
            });
            if(self.instructionImage != null){
                angular.element("#sfeMemotext").hide();
                angular.element("#sfeModalImage").show();
            }
            angular.element("#instructionPopup").modal("show");

        });
    }

    activate(){

        $( "#sfeInstructionImageDiv" ).draggable({
            handle: 'img',
        });

        this.setHeader();

        if(this.domain.getSfeInstructionData()){
            this.instructionData = this.domain.getSfeInstructionData();
            this.setSpecificInstructions();
        }else{
            this.getSpecificInstructions();
        }
        
    }

    getSpecificInstructions(){

        //****** Currently Hard Coded *******//
        let request = {
            operationCode: "PICK",
            partNumber: "UWA13357-001",
            workOrder: "2.13.18",
            stepOrder: 20,
            subStepOrder: 1,
            businessUnit: this.userData.businessUnit
        }

        this.instructionService.getSFEInstructionData(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message && data.messageType == 'ERROR') {
                    self.$state.go('error', { data: data.message });
                } 
                else{
                    this.instructionData = data;
                    this.domain.setSfeInstructionData(data);
                    this.setSpecificInstructions();
                }
            });
    }

    setSpecificInstructions(){
        if(this.instructionData.instructionData.length > 0){
            this.instructionImage = this.instructionData.instructionData[this.currentIndex].attatchment.attachment;
            this.memoText = this.instructionData.instructionData[this.currentIndex].memoText;
            this.instructionAttachSettings.attachmentGrp = this.instructionData.instructionData[this.currentIndex].attachmentGrp;
            this.instructionAttachSettings.businessUnit = this.instructionData.instructionData[this.currentIndex].attachmentGrpBusinessUnit;
            this.zoom = 1;
            $('#sfeImageDiv img').css('transform', 'scale(' + this.zoom + ')');
        }
        if(this.instructionImage == null){
            angular.element("#sfeImageDiv").hide();
            angular.element("#instructionsMemo").css('height','600px');
        }
    }

    toggleImage(){
        if(this.instructionImage != null){
            angular.element("#sfeImageDiv").toggle();
            if(angular.element("#sfeImageDiv").is(":visible")){
                angular.element("#instructionsMemo").css('height','150px');
            }else{
                angular.element("#instructionsMemo").css('height','600px');
            }
        }
    }

    setHeader(){

        //****** Currently Hard Coded *******//

        this.operationCode = "Build 2";
        this.stepCode = "0030";
        this.subStepCode = "1";
        this.mfgComplete = "0";
        this.acceptedQty = "0";
        this.ncrQty = "0";
        this.scrapQty = "0";
    }

    firstSpec(){
        this.currentIndex = 0;
        this.setSpecificInstructions();
    }

    prevSpec(){
        if(this.currentIndex > 0)
        {
           this.currentIndex--;
           this.setSpecificInstructions(); 
        }
        
    }

    nextSpec(){
        if(this.currentIndex < this.instructionData.instructionData.length-1){
           this.currentIndex++;
           this.setSpecificInstructions(); 
        }
        
    }

    lastSpec(){
        this.currentIndex = this.instructionData.instructionData.length-1;
        this.setSpecificInstructions();
    }

    zoomIn(){
        this.zoom++;
        $('#sfeImageDiv img').css('transform', 'scale(' + this.zoom + ')');
    }
    zoomOut(){
        if(this.zoom > 0){
            this.zoom--;
            $('#sfeImageDiv img').css('transform', 'scale(' + this.zoom + ')');
        }
        
    }

    modalShowImage(){
        angular.element("#sfeMemotext").hide();
        angular.element("#sfeModalImage").show();
    }

    modalShowText(){
        angular.element("#sfeModalImage").hide();
        angular.element("#sfeMemotext").show();
    }
    

}

export default SfeInstructionsController;