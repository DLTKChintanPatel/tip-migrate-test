// LINT_TAG C54B5EEA839AB52C368A047D95BEEA7F1407BC31A4D2907FAE9543DCD89C1AFE
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class IntroductionController extends SupplierCommAdminController {
    constructor(introductionService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(introductionService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.introductionService = introductionService;
        this.vari = this.dataService.returnLanguage();
        this.name = 'commIntro';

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
