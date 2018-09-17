// LINT_TAG 24638BD29392EBF39265BE7E83616AEF0227C7B29932440E15B5B2C12C3B27AA
'use strict';
import $log from 'hlog';
import StandardClosureController from '../standardClosure.controller'

class StandardClosureFormViewController extends StandardClosureController {
    constructor(standardClosureFormViewService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope, $location, $timeout, standardclosureservice) {
        super(standardClosureFormViewService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardClosureFormViewService = standardClosureFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardClosureService = standardclosureservice;
        this.domain = standardclosuredomain;
        this.record = {};
        this.memoTextEdited = false;
        this.memoText = "";
        this.standardClosureAttachSettings = {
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

        this.closureDmAttachSettings = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": true,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
            "useDmTemplate": true
        };
        $( "#standardClosureMemo" ).prop('contenteditable', false );
        this.setupAttachBars(this.standardClosureAttachSettings);
        this.setupAttachBars(this.closureDmAttachSettings);

        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.recordChange();
        }

        if(this.domain.recordEdited){
            this.record.businessUnit = this.userData.businessUnit;
            this.record = {
                businessUnit: this.userData.businessUnit,
                standCloseMtsn: 0,
                attachmentGrp: 0,
                attachmentGrpTemplate: 0,
            }
            $( "#standardClosureMemo" ).prop('contenteditable', true );
            this.memoTextEdited = false;
            this.memoText = "";
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.recordChange();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            // if(self.record. && self.record. != ""){
            //     self.saveData(self.record);
            // }else{
            //     self.scope.$emit("SET_WARNING_MESS",self.vari[0].);
            //     angular.element('#warningMess').modal('show');
            // }
            self.saveData(self.record, self.memoText, self.memoTextEdited);
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.recordChange();
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                standCloseMtsn: 0,
                attachmentGrp: 0,
                attachmentGrpTemplate: 0,
            }
            self.memoText = "";
            $( "#standardClosureMemo" ).prop('contenteditable', true );
            self.memoTextEdited = false;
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
        this.standardClosureAttachSettings.attachmentGrp = this.record.attachmentGrp;
        this.closureDmAttachSettings.attachmentGrp = this.record.attachmentGrpTemplate;

        if(this.domain.viewOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit){
            $( "#standardClosureMemo" ).prop('contenteditable', false );
        }else{
            $( "#standardClosureMemo" ).prop('contenteditable', true );
        }
        this.memoTextEdited = false;
        if(this.record.standCloseMtsn && this.record.standCloseMtsn > 0){
            let params = {
                rStatus: "A",
                mtsn: this.record.standCloseMtsn,
                moduleType: "NC",
                businessUnit: this.userData.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getStandardClosureList: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.memoText = data.data.memoHtml;
                    }
                } );
            }else{
                this.memoText = "";
            }
        
    }
    
    saveStandardClosureAttachments ( attachmentGrp ) {
        this.record.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }
    
    saveClosureDmAttachments ( attachmentGrp ) {
        this.record.attachmentGrpTemplate = attachmentGrp;
        this.domain.recordIsEdited();
    }

    memoEdit(){
        this.memoTextEdited = true;
        this.domain.recordIsEdited();
    }
}

export default StandardClosureFormViewController;
