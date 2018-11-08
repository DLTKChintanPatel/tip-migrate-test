// LINT_TAG 78A0C4C9DB54DCF968BC690776437FF418E12DC9AD1DF798CE039D61D8621630
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'
import { openProcessCodeFindForm } from '../../../../../common/processCodeFindForm/processCodeFindForm.controller';

class CodeUsageController extends CaTypeController {
    constructor(codeUsageService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("codeUsage", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.codeUsageService = codeUsageService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.scope.$on('CA_TYPE_RECORD_CHANGED',function(event,arg){
            self.loadProcessCodeDescription.call(self);
        });
        this.loadProcessCodeDescription();
    }

    loadProcessCodeDescription() {
        if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.forceProcessDis && !this.domain.currentSelectedRecord.forceProcessDiscription) {
            let params = {
                businessUnit: this.domain.currentSelectedRecord.businessUnit,
                useCaToProcess: 'F'
            }

            this.codeUsageService.getCaProcessCodeListForCodeUsage(params).then(data =>{
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.processCodeList != null && data.processCodeList.length > 0) {
                        let processCode = data.processCodeList.find(item => item.processCode == this.domain.currentSelectedRecord.forceProcessDis);
                        if(processCode) {
                            this.domain.currentSelectedRecord.forceProcessDiscription = processCode.processDesc;
                        }
                    }
                }
            })
        }
    }

    openProcessCodeFindForm() {
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this);
    }

    processCodeFindFormGridClickOK(selectedRows) {
        angular.element('#processCodeQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].processCode) {
            this.domain.currentSelectedRecord.forceProcessDis = selectedRows[0].processCode;
            this.domain.currentSelectedRecord.forceProcessDiscription = selectedRows[0].processDesc;
            this.dataModified();
        }
    }
}

export default CodeUsageController;