// LINT_TAG 5071B0E8A7D1616BD4FBAF580092BA2AA8023DAC17F981ECBBBD250095A887BA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
// import specificCriteriaUsageService from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.svc';
// merged in from .component.js
// import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.controller';
// import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.html-modified.js';
import { SpecificCriteriaUsage } from './../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component';
import { SpecificCriteriaUsageService } from './../../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.service';

let specificCriteriaUsageComponent = function() {
    return {
        "template":         '<div></div>',    // Need to add template from SpecificCriteriaUsage when migrating to angular
        SpecificCriteriaUsage,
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
    .factory('specificCriteriaUsageService', SpecificCriteriaUsageService.factory);

export default specificCriteriaUsage;