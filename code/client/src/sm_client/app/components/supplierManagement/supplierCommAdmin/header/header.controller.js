// LINT_TAG CCAC145D89FBF7E9A0026AE3A172883E4DFCEB6AC6FC8FDAA8DA36536C3A317B
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class HeaderController extends SupplierCommAdminController {
    constructor(headerService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commHeader', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.headerService = headerService;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateAddressText() {
        this.headerService.commAdminMemoData.updateAddressText = true;
        this.updateField();
    }

    getAddressTextEditor() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    //self.domain.recordIsEdited();
                    self.updateAddressText();// Put your code or call function which you want to be called when data changed
                }
            });
        };

        editorConfig.readOnly = '(vm.headerService.isLetterReadOnly || "F" == vm.headerService.commAdminData.showAddressMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.headerService.commAdminMemoData.addressText', //  This is a model element that we want to tie
            "readOnly": '(vm.headerService.isLetterReadOnly || "F" == vm.headerService.commAdminData.showAddressMtsn || vm.domain.isScreenReadOnlyForAdmin)', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.headerService.isLetterReadOnly || "F" == vm.headerService.commAdminData.showAddressMtsn)'
        };
        return editorConfig;
    }
}

export default HeaderController;
