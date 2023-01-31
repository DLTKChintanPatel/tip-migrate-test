// LINT_TAG 32522456ECF6DAD56A18C1A1E89DE171233D74D2B94BC177B60FF05A0FAAB542
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
// import specificCriteriaReviewService from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.controller';
// import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.html-modified.js';
import { SpecificCriteriaReview } from './../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';
import { SpecificCriteriaReviewService } from './../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.service';

let specificCriteriaReviewComponent = function() {
    return {
        "template":         '<div></div>',    // Need to add template from SpecificCriteriaReview when migrating to angular
        SpecificCriteriaReview,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaReview = angular.module('workInstructionStepSpecCritReview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritreview', {
                "url":      '/workinstructionstepspeccritreview',
                "template": '<workinstructionstepspeccritreview></workinstructionstepspeccritreview>'
            });
    })
    .directive('workinstructionstepspeccritreview', specificCriteriaReviewComponent)
    .factory('specificCriteriaReviewService', SpecificCriteriaReviewService.factory);

export default specificCriteriaReview;

