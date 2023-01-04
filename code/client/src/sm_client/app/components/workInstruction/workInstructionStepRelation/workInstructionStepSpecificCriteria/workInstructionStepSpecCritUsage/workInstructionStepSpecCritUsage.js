// LINT_TAG 13A4F080F4E20FCE7CBFCCD5E86A92394DF2768F34DDDEDC9C4626FB58F8B2C5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import specificCriteriaUsageService from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.html-modified.js';

let specificCriteriaUsageComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaUsage = angular.module('workInstructionStepSpecCritUsage', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritusage', {
                "url":      '/workinstructionstepspeccritusage',
                "template": '<workinstructionstepspeccritusage></workinstructionstepspeccritusage>'
            });
    })
    .directive('workinstructionstepspeccritusage', specificCriteriaUsageComponent)
    .factory('specificCriteriaUsageService', specificCriteriaUsageService.factory);

export default specificCriteriaUsage;