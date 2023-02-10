// LINT_TAG 714AF4C3C4A22E175E1D34AE2DC3E5D5102A4A69FBE4858108B0E17C90C66D61
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
// import specificCriteriaDetailService from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.svc';
// merged in from .component.js
// import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.html-modified.js';
import { SpecificCriteriaFormView } from './../../../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component';
import { SpecificCriteriaFormViewService } from './../../../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.service';

let specificCriteriaDetailComponent = function() {
    return {
        "template":         '<div></div>',    // Need to add template from SpecificCriteriaFormView when migrating to angular
        SpecificCriteriaFormView,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaDetail = angular.module('workInstructionStepSpecCritDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritdetail', {
                "url":      '/workinstructionstepspeccritdetail',
                "template": '<workinstructionstepspeccritdetail></workinstructionstepspeccritdetail>'
            });
    })
    .directive('workinstructionstepspeccritdetail', specificCriteriaDetailComponent)
    .factory('specificCriteriaDetailService', SpecificCriteriaFormViewService.factory);

export default specificCriteriaDetail;