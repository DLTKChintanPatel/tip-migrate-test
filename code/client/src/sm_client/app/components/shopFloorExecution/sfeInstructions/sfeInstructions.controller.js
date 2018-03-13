'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeInstructionsController extends ShopFloorExecutionController {
    constructor(sfeInstructionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeInstructions', dataService, shopfloorexecutiondomain, sfeInstructionsService, $state, $stateParams, $q, $scope, $timeout, $location);
        
        this.instructionService = sfeInstructionsService;


        this.zoom = 1;
        
        $( "#sfeInstructionImageDiv" ).draggable({
            handle: 'img',
        });

        this.instructionAttachSettings = {
            isViewOnly: true,
            moduleType: "SFE",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.activate();
    }

    activate(){
        
    }

    zoomIn(){
        this.zoom++;
        $('#sfeInstructionImageDiv img').css('transform', 'scale(' + this.zoom + ')');
    }
    zoomOut(){
        this.zoom--;
        $('#sfeInstructionImageDiv img').css('transform', 'scale(' + this.zoom + ')');
    }
    

}

export default SfeInstructionsController;