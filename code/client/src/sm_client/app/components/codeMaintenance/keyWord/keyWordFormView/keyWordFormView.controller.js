// LINT_TAG 9A51D0557B9A3727ED0B198350B53F6A64E039511A553C2324E41B6B08B08F87
'use strict';
import $log from 'hlog';
import KeywordController from '../keyword.controller'
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class KeywordFormViewController extends KeywordController {
    constructor(keywordFormViewService, dataService, $state, keywordDomain, $stateParams, $q, $scope, $location, $timeout, keywordService, messageDialogBoxService) {
        super("keywordformview",keywordFormViewService, dataService, $state, keywordDomain, $stateParams, $q, $scope, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.keywordFormViewService = keywordFormViewService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.keywordService = keywordService;
        this.domain = keywordDomain;
        this.timeout = $timeout;
        this.record = {};
        this.dataService = dataService;
        
        let newKeywordRecord = {
            businessUnit: this.userData.businessUnit,
            appliesToDmViewer: false,
            keyword: this.record.keyword,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newKeywordRecord)
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('DEPARTMENT_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_DEPARTMENT_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
             self.changeRecordTo(newKeywordRecord);
        } );

        $scope.$on('DELETE_DEPARTMENT_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on('SAVE_CHANGES', (event) => {
            if (!this.record.keyword) {
                let warningMessage = "Please Enter a DM Category Code before continuing.";
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.saveData();
            }
        });
    }

    changeRecordTo(record) {
        this.timeout(()=>{
            this.record = angular.copy(record);
        },0);
    }
    
    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck(){
        if( !this.record.KeyNumber ) {
            let warningMessage = this.vari[0].ENTER_DEPARTMENT_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true
        } else if( !this.record.deptCode ) {
            let warningMessage = this.vari[0].ENTER_DEPARTMENT_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true
        }
        return false;
    }

    saveData(){
        // if( this.validationCheck() ){
        //     return;
        // }
        let params = {
            keyword:this.record.keyword,
            appliesToDm: "T",
            businessUnit: this.userData.businessUnit,
            appliesToDmViewer: "T",
            rstatus: "A",
            isDeleted : false
        };

        // if(this.domain.newRecord) {
        //     params.keywordRecord = {
        //         ...params.keywordRecord,
        //         KeyNumber: this.record.KeyNumber
        //     }
        // }

        this.dataService.saveKeywodFormView(params).then(data => {
            if(data.message){
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // if(!params.isNew) {
                //     let keywordRecord = angular.copy(data.keywordRecord);
                //     keywordRecord.appliesToDmViewer = (keywordRecord.appliesToDmViewer == 'T') ? true :false;
                //     let index = this.domain.originalGridData.findIndex(row => angular.equals(row,this.domain.currentSelectedRecord));
                //     if(index != -1){
                //         this.domain.originalGridData[index] = keywordRecord;
                //     }
                //     if (angular.equals(this.domain.currentKeywordGridResults[this.domain.currentRecordIndex],this.domain.currentSelectedRecord)) {
                //         this.domain.currentKeywordGridResults[this.domain.currentRecordIndex] = keywordRecord;
                //     }
                //     this.domain.currentSelectedRecord = keywordRecord;
                //     this.record = data.keywordRecord;
                // } else {
                //     this.record = data.keywordRecord;
                //     this.domain.currentKeywordGridResults.push(angular.copy(this.record));
                //     this.domain.originalGridData.push(angular.copy(this.record));
                //     this.domain.currentSelectedRecord = angular.copy(this.record);
                //     this.domain.currentRecordIndex = this.domain.currentKeywordGridResults.length - 1;
                // }
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(response => {
                if (response === "Ok") {
                    // if (this.domain.newRecord) {
                        
                    // })
                    this.clearDomainFlags();
                }
            });  
            }
        })
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default KeywordFormViewController;
