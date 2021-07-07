// LINT_TAG BBD06F2922D3E5E08BA7D67403E4B130D911F497CFEB8F5E1624FB4EF20FF385
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ClosingController extends SupplierCommAdminController {
    constructor(closingService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(closingService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.closingService = closingService;
        this.vari = this.dataService.returnLanguage();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateClosingText() {
        this.closingService.commAdminMemoData.updateCloseText = true;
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
        editorConfig.readOnly = '(vm.closingService.isLetterReadOnly || "F" == vm.closingService.commAdminData.showCloseMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.closingService.commAdminMemoData.closeText', //  This is a model element that we want to tie
            "readOnly": '(vm.closingService.isLetterReadOnly || "F" == vm.closingService.commAdminData.showCloseMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.closingService.isLetterReadOnly || "F" == vm.closingService.commAdminData.showCloseMtsn)'
        };
        return editorConfig;
    }
}

export default ClosingController;
