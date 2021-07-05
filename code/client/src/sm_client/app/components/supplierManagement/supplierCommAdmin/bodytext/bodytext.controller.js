// LINT_TAG EDC3C4532C2CE326DC910A76C7A6568B14A6220E0186585680F3D7C900821FD1
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class BodytextController extends SupplierCommAdminController {
    constructor(bodytextService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commBody', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.bodytextService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();

        this.availablePeriods = this.bodytextService.getAvailablePeriods();

        $log.info(this.commAdminData);
        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateTrendsText() {
        this.bodytextService.commAdminMemoData.updateTrendsText = true;
        this.updateField();
    }

    updateGoalsText() {
        this.bodytextService.commAdminMemoData.updateGoalsText = true;
        this.updateField();
    }

    getTrendsParagraphTextEditor() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTrendsText();// Put your code or call function which you want to be called when data changed
                }
            });
        };
        editorConfig.readOnly = '(vm.bodytextService.isLetterReadOnly || "F" == vm.bodytextService.commAdminData.showTrendsMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.bodytextService.commAdminMemoData.trendsText', //  This is a model element that we want to tie
            "readOnly": '(vm.bodytextService.isLetterReadOnly || "F" == vm.bodytextService.commAdminData.showTrendsMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.bodytextService.isLetterReadOnly || "F" == vm.bodytextService.commAdminData.showTrendsMtsn)'
        };
        return editorConfig;
    }

    getDisplayGoalsTextEditor() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateGoalsText();// Put your code or call function which you want to be called when data changed
                }
            });
        };
        editorConfig.readOnly = '(vm.bodytextService.isLetterReadOnly || "F" == vm.bodytextService.commAdminData.showGoalsMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.bodytextService.commAdminMemoData.goalsText', //  This is a model element that we want to tie
            "readOnly": '(vm.bodytextService.isLetterReadOnly || "F" == vm.bodytextService.commAdminData.showGoalsMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.bodytextService.isLetterReadOnly || "F" == vm.bodytextService.commAdminData.showGoalsMtsn)'
        };
        return editorConfig;
    }
}

export default BodytextController;
