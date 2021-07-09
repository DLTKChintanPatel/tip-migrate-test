// LINT_TAG 2696A76887C2CFFDA1C9056C3B27BE7730CD88398C7F6E29C5F313DA7DF8338
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class BodytextController extends SupplierCommAdminController {
    constructor(bodytextService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commBody', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.bodytextService = bodytextService;
        this.supplierCommAdminService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();

        this.availablePeriods = this.supplierCommAdminService.getAvailablePeriods();

        $log.info(this.commAdminData);
        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    updateTrendsText() {
        this.supplierCommAdminService.commAdminMemoData.updateTrendsText = true;
        this.updateField();
    }

    updateGoalsText() {
        this.supplierCommAdminService.commAdminMemoData.updateGoalsText = true;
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
        editorConfig.readOnly = '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showTrendsMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.supplierCommAdminService.commAdminMemoData.trendsText', //  This is a model element that we want to tie
            "readOnly": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showTrendsMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showTrendsMtsn)'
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
        editorConfig.readOnly = '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showGoalsMtsn)'; // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                        //incase editing is always readonly or always editable
        editorConfig.bindingOptions = {
            "value":    'vm.supplierCommAdminService.commAdminMemoData.goalsText', //  This is a model element that we want to tie
            "readOnly": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showGoalsMtsn) || vm.domain.isScreenReadOnlyForAdmin', // function we want to call or variable to decide read only or not. ex “vm.isScreenReadOnly” or “vm.isScreenReadOnly()” or “false” or “true” (false or true        I                                                                                                                     //  incase editing is always readonly or always editable
            "disabled": '(vm.supplierCommAdminService.isLetterReadOnly || "F" == vm.supplierCommAdminService.commAdminData.showGoalsMtsn)'
        };
        return editorConfig;
    }
}

export default BodytextController;
