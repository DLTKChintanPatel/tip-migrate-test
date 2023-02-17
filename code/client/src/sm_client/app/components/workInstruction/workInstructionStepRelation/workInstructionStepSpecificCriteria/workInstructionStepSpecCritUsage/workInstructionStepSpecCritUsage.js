// LINT_TAG 9EF24DCFA7CDBB887AA4B15E07FDF164476B3C842AF08CC067D15543CFB8ACF4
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
    .factory('specificCriteriaUsageService', SpecificCriteriaUsageService.factory);

export default specificCriteriaUsage;