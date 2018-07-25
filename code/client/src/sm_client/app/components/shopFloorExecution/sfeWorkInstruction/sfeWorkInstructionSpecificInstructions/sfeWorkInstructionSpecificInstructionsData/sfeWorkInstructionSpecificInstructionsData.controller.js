'use strict';
import sfeWorkInstructionSpecificInstructionsController from '../sfeWorkInstructionSpecificInstructions.controller';
import $log from 'hlog';

class sfeWorkInstructionSpecificInstructionsDataController extends sfeWorkInstructionSpecificInstructionsController {
    constructor ( dataService, shopfloorexecutiondomain, sfeWorkInstructionSpecificInstructionsDataservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, shopfloorexecutiondomain, sfeWorkInstructionSpecificInstructionsDataservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = shopfloorexecutiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.visibleAttachSettings = {
            isViewOnly: false,
            moduleType: "SN",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: this.domain.workInstructions.specificInstructionsHeader.businessUnit,
            attachmentGrp: this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable,
            viewingDoc: false
        };

        this.specificAttachSettings = {
            isViewOnly: false,
            moduleType: "SN",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: this.domain.workInstructions.specificInstructionsHeader.businessUnit,
            attachmentGrp: this.domain.workInstructions.specificInstructionsHeader.attachmentGrp,
            viewingDoc: false
        };

        this.setupAttachBars(this.visibleAttachSettings);
        this.setupAttachBars(this.specificAttachSettings);

        var self = this;
        $scope.$on('SPECIFIC_INSTRUCTION_CHANGED', function(event,arg){
           self.setSpecificInstructionData();
        });

    }

    editRecord(){
        this.domain.workInstructions.recordEdited = true;
        this.domain.workInstructions.textEdited = true;
    }

    setSpecificInstructionData(){
        this.visibleAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader.businessUnit;
        this.visibleAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable;

        this.specificAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader.businessUnit;
        this.specificAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader.attachmentGrp;
    }

    savespecificAttachments(group){
        this.specificAttachSettings.attachmentGrp = group;
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrp = group;
        this.domain.workInstructions.recordEdited = true;
    }

    saveVisibleAttachments(group){
        this.visibleAttachSettings.attachmentGrp = group;
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable = group;
        this.domain.workInstructions.recordEdited = true;
    }

}

export default sfeWorkInstructionSpecificInstructionsDataController;