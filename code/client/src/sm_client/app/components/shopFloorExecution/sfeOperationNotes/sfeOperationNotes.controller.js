'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeOperationNotesController extends ShopFloorExecutionController {
    constructor(sfeOperationNotesService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeOperationNotes', dataService, shopfloorexecutiondomain, sfeOperationNotesService, $state, $stateParams, $q, $scope, $timeout, $location);
        
        this.operationNotesService = sfeOperationNotesService;

        this.operationNotes = null;

        this.operationAttachSettings = {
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
    }

    activate(){
        this.domain.get
        if(this.domain.getSfeOperationNotesData() != null){
           this.operationNotes = this.domain.getSfeOperationNotesData();
        }else{
            this.getOperationNotesData();
        };
    }

    getOperationNotesData(){

         //****** Currently Hard Coded *******//
         let request = {
            stepSn: 61498,
            businessUnit: this.userData.businessUnit
        }

        this.operationNotesService.getOperationNotes(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message && data.messageType == 'ERROR') {
                    self.$state.go('error', { data: data.message });
                } 
                else{
                    this.operationNotes = data;
                    this.domain.setSfeOperationNotesData(data);
                }
            });

    } 
    
    saveOperationData(){

        //****** Currently Hard Coded *******//
        let request = {
            stepSn: 61498,
            text: this.operationNotes.text,
            businessUnit: this.userData.businessUnit
        }

        this.operationNotesService.updateOperationNotes(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message && data.messageType == 'ERROR') {
                    self.$state.go('error', { data: data.message });
                } 
                else{
                    this.operationNotes = data;
                    this.domain.setSfeOperationNotesData(data);
                    this.tabSaved = true;
                }
            });

    }

}

export default SfeOperationNotesController;
