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
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.specificAttachSettings = {
            isViewOnly: false,
            moduleType: "SN",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

    }

}

export default sfeWorkInstructionSpecificInstructionsDataController;