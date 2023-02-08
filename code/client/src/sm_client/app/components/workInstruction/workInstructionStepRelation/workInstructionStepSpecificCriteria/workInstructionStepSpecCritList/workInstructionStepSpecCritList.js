// LINT_TAG F46E87ADFBEB626599EDA8BBFBE8ECBFFEC2A859E693AE504E9EFA82C0DF00C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
// import specificCriteriaListService from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.controller';
// import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.html-modified.js';
import { SpecificCriteriaList } from './../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';
import { SpecificCriteriaListService } from './../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.service';

let specificCriteriaListComponent = function() {
    return {
        "template":         '<div></div>',    // Need to add template from SpecificCriteriaList when migrating to angular
        SpecificCriteriaList,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaList = angular.module('workInstructionStepSpecCritList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist', {
                "url":      '/workinstructionstepspeccritlist',
                "template": '<workinstructionstepspeccritlist></workinstructionstepspeccritlist>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('workinstructionstepspeccritlist', specificCriteriaListComponent)
    .factory('specificCriteriaListService', SpecificCriteriaListService.factory);

export default specificCriteriaList;