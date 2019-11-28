// LINT_TAG 9BD6DC197040B2CA1F6A3FE7EA1A5C373B6AEDE31A7BF7C1E1CB8DABC6CB568E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import specificCriteriaUsageService from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.html!text';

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