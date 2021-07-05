// LINT_TAG 5FF8CE78916D22A9786B2A15FFC7CA5B78FB05ADCCC3FCF73D4C362E093E6553
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class HeaderController extends SupplierCommAdminController {
    constructor(headerService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commHeader', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.headerService = headerService;
        this.supplierCommAdminService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateAddressText() {
        this.supplierCommAdminService.commAdminMemoData.updateAddressText = true;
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

        editorConfig.readOnly = '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showAddressMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.supplierCommAdminService.commAdminMemoData.addressText', //  This is a model element that we want to tie
            "readOnly": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showAddressMtsn || vm.domain.isScreenReadOnlyForAdmin)', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showAddressMtsn)'
        };
        return editorConfig;
    }
}

export default HeaderController;
