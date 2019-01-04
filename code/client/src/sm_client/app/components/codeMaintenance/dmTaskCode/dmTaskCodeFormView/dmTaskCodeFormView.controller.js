// LINT_TAG 515D363C712FF4B6D4560255C293CD61865DE735B364AEDEF0FAD5A44960831E
'use strict';
import $log from 'hlog';
import DMTaskCodeController from '../dmTaskCode.controller'
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class DMTaskCodeFormViewController extends DMTaskCodeController {
    constructor(dmTaskCodeFormViewService, dataService, $state, dmtaskcodedomain, $stateParams, $q, $scope, $location, $timeout, dmtaskcodeservice) {
        super(dmTaskCodeFormViewService, dataService, $state, dmtaskcodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmTaskCodeFormViewService = dmTaskCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmTaskCodeService = dmtaskcodeservice;
        this.domain = dmtaskcodedomain;
        this.memoText = "";
        this.record = {};
        this.memoTextEdited = false;
        this.dmTaskCodeAttachSettings = {
            "isViewOnly": false,
            "moduleType": "G",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": true,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.dmTaskCodeAttachSettings);

        $( "#dmTaskCodeMemo" ).prop('contenteditable', false );
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.recordChange();
        }

        if(this.domain.recordEdited){
            this.record.businessUnit = this.userData.businessUnit;
            this.record = {
                businessUnit: this.userData.businessUnit,
                taskPlanMtsn: 0,
                attachGrpTaskPlan: 0,
                taskPlanType:  "B",
                preventPriorTaskEditSeq: "N",
            }
            this.memoTextEdited = false;
            this.memoText = "";
            $( "#dmTaskCodeMemo" ).prop('contenteditable', true );
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            // if(self.domain.queryData.dmTaskCode && self.domain.queryData.dmTaskCode != ""){
            //    self.saveData(self.domain.queryData, self.memoText, self.memoTextEdited);
            // }else{
            //     self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_TASK_CODE_VALID);
            //     angular.element('#warningMess').modal('show');
            // }
            // this.createRecord();
            self.saveData(self.domain.queryData);
        } );
        // $scope.$on( 'SAVE_DATA', function ( event, arg ) {
        //     self.saveFormData();
        //     console.log('save: ' + 'dmTaskCodeFormView');
        // } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.recordChange();
        } );
        $scope.$on( 'CREATE_DATA', () => {
            this.createRecord();
        } );
        if($stateParams.createData) {
            this.createRecord();
        }
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.recordChange();
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
    saveFormData() {
        if (!this.record.taskCode) {
        } else {
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                this.setUserAccess();
            });
    
        }
    }
    createRecord() {
        this.record = [];
        this.record = {
            businessUnit: this.userData.businessUnit,
            appliesToDM: this.record.appliesToDM,
            taskPlanMtsn:561,
            attachGrpTaskPlan:585,
            preventPriorTaskEditSeq: "N",
            taskCode: this.record.taskCode,
            taskDesc: this.record.taskDesc,
            isDeleted:false,
            rstatus:"A",
            taskPlanCompletion:this.record.taskPlanCompletion,
        }
        // $("#dmTaskCodeMemo").prop('contenteditable', true);
        // this.memoTextEdited = false;
        // this.memoText = "";
        // this.dmTaskCodeAttachSettings.attachmentGrp = 0;
        // this.domain.currentSelectedRecord = this.record;
    }

    recordChange(){
        this.record = angular.copy(this.domain.currentSelectedRecord);
        this.dmTaskCodeAttachSettings.attachmentGrp = this.record.attachGrpTaskPlan;
        if(this.domain.viewOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit){
            $( "#dmTaskCodeMemo" ).prop('contenteditable', false );
        }else{
            $( "#dmTaskCodeMemo" ).prop('contenteditable', true );
        }
        this.memoTextEdited = false;
        if(this.record.taskPlanMtsn && this.record.taskPlanMtsn > 0){
            let params = {
                rStatus: "A",
                mtsn: this.record.taskPlanMtsn,
                moduleType: "G",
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
        this.record.attachGrpTaskPlan = attachmentGrp;
        this.domain.recordIsEdited();
    }

    memoEdit(){
        this.memoTextEdited = true;
        this.domain.recordIsEdited();
    }

    findSkillLevel(){
        if(this.domain.viewOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == 'I' || this.record.businessUnit != this.userData.businessUnit){

        }else{
            openSkillLevelFindForm(this)
            angular.element("#skillLevelQuery").modal("show"); 
        }
        
    }

    skillLevelFindFormGridClickOK(result){
        this.record.skillLevel = result.skillLevel;
        angular.element("#skillLevelQuery").modal("hide");
    }
}

export default DMTaskCodeFormViewController;
