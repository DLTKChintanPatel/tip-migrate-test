// LINT_TAG C0602D6D922686A498DB8D895FF252C6538A7644ADC36D43BEE566E204145A89
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class IntroductionController extends SupplierCommAdminController {
    constructor(introductionService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commIntro', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.introductionService = introductionService;
        this.supplierCommAdminService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();

        this.todaysDate = new Date();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateIntroText() {
        this.supplierCommAdminService.commAdminMemoData.updateIntroText = true;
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
        editorConfig.readOnly = '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showIntroMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.supplierCommAdminService.commAdminMemoData.introText', //  This is a model element that we want to tie
            "readOnly": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showIntroMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showIntroMtsn)'
        };
        return editorConfig;
    }
}

export default IntroductionController;
