// LINT_TAG 1BDDFF10364ACA0A6ABB6D3C54902725166BC7E2307A8E04B42AAF0E3A483669
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class BodytextController extends SupplierCommAdminController {
    constructor(bodytextService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout) {
        super(bodytextService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.bodytextService = bodytextService;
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
