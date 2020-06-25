// LINT_TAG C0E8B2065C69B7C99BC512B83B1641F6CFE03D9AF053D1EA6591A0762D3C93BC
'use strict';
import $log from 'hlog';

import Enums from '../../../common/enums';

import {
    openAssetNumberFindForm
} from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';

var parentScope = {};
var childScope = {};
var multiSelect = false;

class SpecificCalibrationCopyWizardModalController {
    constructor(dataService, $scope, $timeout, $compile, messageDialogBoxService) {
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.enums = new Enums();
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.screenNames = {
            query: "query",
            copyFrom: "copyFrom",
            copyTo: "copyTo",
            result: "result",
        }
        childScope = this;
    }

    openAssetFindForm(dataField) {
        openAssetNumberFindForm(this);
        this.assetNumberFindFormDataField = dataField;
        angular.element('#assetNumberQuery').modal('show');
    }

    assetNumberFindFormGridClickOK(assetNumberObj) {
        if (assetNumberObj && assetNumberObj.length) {
            this[this.assetNumberFindFormDataField] = assetNumberObj[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    initializeScope() {
        this.assetNumberFindFormDataField = '';

        this.visibleTabs = {
            query: true,
            copyFrom: false,
            copyTo: false,
            result: false,
        }
        this.clearWizQuery();
        this.clearNewHeader();

        this.triggerQueryTab();
    }

    clearWizQuery() {
        this.queryCriteriaCode = '';
        this.queryToolNumber = '';
    }

    clearNewHeader() {
        this.newHeaderToolNumber = '';
    }

    navNextToTab(screenName) {
        switch(screenName) {
            case this.screenNames.result:
                this.visibleTabs.result = true;
            case this.screenNames.copyTo:
                this.visibleTabs.copyTo = true;
            case this.screenNames.copyFrom:
                this.visibleTabs.copyFrom = true;
            default: break
        }
        this.triggerTab(screenName);
    }

    navBackToTab(screenName) {
        switch(screenName) {
            case this.screenNames.query:
                this.visibleTabs.copyFrom = false;
            case this.screenNames.copyFrom:
                this.visibleTabs.copyTo = false;
            case this.screenNames.copyTo:
                this.visibleTabs.result = false;
            default: break
        }
        this.triggerTab(screenName);
    }

    triggerTab(screenName) {
        switch(screenName) {
            case this.screenNames.result:
                this.triggerResultTab();
                break;
            case this.screenNames.copyTo:
                this.triggerCopyToTab();
                break;
            case this.screenNames.copyFrom:
                this.triggerCopyFromTab();
                break;
            case this.screenNames.query:
                this.triggerQueryTab();
                break;
            default: break
        }
    }

    queryCriteria() {
        this.navNextToTab(this.screenNames.copyFrom);
    }

    openNewHeader() {
        this.navNextToTab(this.screenNames.copyTo);
    }

    openCopyCritResult() {
        this.navNextToTab(this.screenNames.result);
    }

    againFunction() {
        this.navBackToTab(this.screenNames.query);
    }

    triggerQueryTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-query-tab").trigger('click');
    }
    triggerCopyFromTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-copy-from-tab").trigger('click');
    }
    triggerCopyToTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-copy-to-tab").trigger('click');
    }
    triggerResultTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-result-tab").trigger('click');
    }
}

export function openSpecificCalibrationCopyWizard(pageScope) {
    parentScope = pageScope;
    angular.element('#gtSpecificCriteriaCopyWizardModal').modal('show');
    childScope.initializeScope();
}

export default SpecificCalibrationCopyWizardModalController;
