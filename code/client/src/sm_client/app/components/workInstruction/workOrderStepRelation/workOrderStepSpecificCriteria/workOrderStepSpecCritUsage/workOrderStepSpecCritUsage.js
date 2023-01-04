// LINT_TAG FD42C0A5B4B873124B41719DEF6003D18466AA607D6412A1BC81A395549D7FAA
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

let specificCriteriaUsage = angular.module('workOrderStepSpecCritUsage', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderspeccritusage', {
                "url":      '/workorderstepspeccritusage',
                "template": '<workorderstepspeccritusage></workorderstepspeccritusage>'
            });
    })
    .directive('workorderstepspeccritusage', specificCriteriaUsageComponent)
    .factory('specificCriteriaUsageService', specificCriteriaUsageService.factory);

export default specificCriteriaUsage;