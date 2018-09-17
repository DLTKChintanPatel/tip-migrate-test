'use strict';
import $log from 'hlog';
import TaskCodeController from '../taskCode.controller'

class TaskCodeFormViewController extends TaskCodeController {
    constructor(taskCodeFormViewService, dataService, $state, taskcodedomain, $stateParams, $q, $scope, $location, $timeout, taskcodeservice) {
        super(taskCodeFormViewService, dataService, $state, taskcodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.taskCodeFormViewService = taskCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.taskCodeService = taskcodeservice;
        this.domain = taskcodedomain;
        this.memoText = "";
        this.record = {};
        this.memoTextEdited = false;
        this.taskCodeAttachSettings = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": true,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.taskCodeAttachSettings);

        $( "#taskCodeMemo" ).prop('contenteditable', false );
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.recordChange();
        }

        if(this.domain.recordEdited){
            this.record.businessUnit = this.userData.businessUnit;
            self.record = {
                businessUnit: self.userData.businessUnit,
                standDispMtsn: 0,
                attachmentGrp: 0,
                attachmentGrpTemplate: 0,
            }
            this.memoTextEdited = false;
            this.memoText = "";
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.recordChange();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.shortDesc && self.record.shortDesc != ""){
               self.saveData(self.record, self.memoText, self.memoTextEdited);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_TASK_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.recordChange();
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                standDispMtsn: 0,
                attachmentGrp: 0,
                attachmentGrpTemplate: 0,
            }
            $( "#taskCodeMemo" ).prop('contenteditable', true );
            self.memoTextEdited = false;
            self.memoText = "";
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.recordChange();
        } );
        
        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    recordChange(){
        this.record = angular.copy(this.domain.currentSelectedRecord);
        this.taskCodeAttachSettings.attachmentGrp = this.record.attachmentGrp;
        if(this.domain.viewOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit){
            $( "#taskCodeMemo" ).prop('contenteditable', false );
        }else{
            $( "#taskCodeMemo" ).prop('contenteditable', true );
        }
        this.memoTextEdited = false;
        if(this.record.standDispMtsn && this.record.standDispMtsn > 0){
            let params = {
                rStatus: "A",
                mtsn: this.record.standDispMtsn,
                moduleType: "NC",
                businessUnit: this.userData.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemoText: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                         this.memoText = data.data.memoHtml;
                    }
                } );
            }
            else{
                this.memoText = "";
            }
        
    }
    
    saveTaskCodeAttachments ( attachmentGrp ) {
        this.record.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }

    memoEdit(){
        this.memoTextEdited = true;
        this.domain.recordIsEdited();
    }
}

export default TaskCodeFormViewController;
