// LINT_TAG E12554CCF429DFB750EE65309F1DC95E1105C49753018807BA610D5B6BE7DEEF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipInspectInspectService from '../../../ipInspect/ipInspectInspect/ipInspectInspect.svc';
import CommonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import MemoTextFindForm from '../../../common/memoTextFindForm/memoTextFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import skillValidation from "../../../common/skillValidation/skillValidation";
import skillLevelOverride from '../../../common/skillLevelOverride/skillLevelOverride';
import assetNumberFindForm  from '../../../common/assetNumberFindForm/assetNumberFindForm';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

import controller from '../../../ipInspect/ipInspectInspect/ipInspectInspect.controller';
import template from '../../../ipInspect/ipInspectInspect/ipInspectInspect.html-modified.js';

let ipInspectInspectComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipInspectInspect = angular.module('sfeipinspectinspect', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'commoncriteriafindform', 'memotextfindform', 'infodrilldownform', skillValidation.name, assetNumberFindForm.name,
    messageDialogBox.name, skillLevelOverride.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectinspect', {
                "url":      '/sfeipinspectinspect',
                "template": '<sfeipinspectinspect></sfeipinspectinspect>',
                "params":   {
                    "ipSelectRow": null
                }
            });
    })
    .directive('sfeipinspectinspect', ipInspectInspectComponent)
    .factory('ipInspectInspectService', ipInspectInspectService.factory);

export default ipInspectInspect;
