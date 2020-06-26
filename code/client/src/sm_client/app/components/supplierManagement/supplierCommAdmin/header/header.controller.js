// LINT_TAG C9C72F7106053FA12D720B3D85AB846AE1B05DDCFDFE2A1A48C63A7C53C821AD
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class HeaderController extends SupplierCommAdminController {
    constructor(headerService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout) {
        super(headerService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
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
