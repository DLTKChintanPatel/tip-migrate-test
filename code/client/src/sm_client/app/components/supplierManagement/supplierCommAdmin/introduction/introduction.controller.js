// LINT_TAG D782FEC30D43D8B00FFE3C831FB16E91C5EF5FCF15028A8F6E6A7D4564AB0161
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class IntroductionController extends SupplierCommAdminController {
    constructor(introductionService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commIntro', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.introductionService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();

        this.todaysDate = new Date();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateIntroText() {
        this.introductionService.commAdminMemoData.updateIntroText = true;
        this.updateField();
    }

    getIntroductionTextEditor() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    //self.domain.recordIsEdited();
                    self.updateIntroText();// Put your code or call function which you want to be called when data changed
                }
            });
        };
        editorConfig.readOnly = '(vm.introductionService.isLetterReadOnly || "F" == vm.introductionService.commAdminData.showIntroMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.introductionService.commAdminMemoData.introText', //  This is a model element that we want to tie
            "readOnly": '(vm.introductionService.isLetterReadOnly || "F" == vm.introductionService.commAdminData.showIntroMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.introductionService.isLetterReadOnly || "F" == vm.introductionService.commAdminData.showIntroMtsn)'
        };
        return editorConfig;
    }
}

export default IntroductionController;
