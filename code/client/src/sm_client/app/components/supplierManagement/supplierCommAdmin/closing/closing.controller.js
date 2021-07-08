// LINT_TAG B75D8A910B8E05CE30520E6239EFF0C8885438528C66218596B130697F00E543
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ClosingController extends SupplierCommAdminController {
    constructor(closingService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commClosing', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.closingService = closingService;
        this.supplierCommAdminService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateClosingText() {
        this.supplierCommAdminService.commAdminMemoData.updateCloseText = true;
        this.updateField();
    }

    getClosingTextEditor() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateClosingText();// Put your code or call function which you want to be called when data changed
                }
            });
        };
        editorConfig.readOnly = '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showCloseMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.supplierCommAdminService.commAdminMemoData.closeText', //  This is a model element that we want to tie
            "readOnly": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showCloseMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showCloseMtsn)'
        };
        return editorConfig;
    }
}

export default ClosingController;
