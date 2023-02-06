// LINT_TAG 6D7D56EB3115A81660BC1A0CC6363EC8C8DDC58A091269F4CD6E2237EA059FA9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
// merged in from .component.js
// import template from '../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.html-modified.js';
import { SpecificCriteriaUsage } from './../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component';
import { SpecificCriteriaUsageService } from './../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.service';

let specificCriteriaUsageComponent = function() {
    return {
        "template":         '<div></div>',	// Need to add template from SpecificCriteriaUsage when migrating to angular
        SpecificCriteriaUsage,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaUsage = angular.module('workInstructionSpecCritUsage', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritusage', {
                "url":      '/workinstructionspeccritusage',
                "template": '<workinstructionspeccritusage></workinstructionspeccritusage>'
            });
    })
    .directive('workinstructionspeccritusage', specificCriteriaUsageComponent)
    .factory('specificCriteriaUsageService', SpecificCriteriaUsageService.factory);

export default specificCriteriaUsage;