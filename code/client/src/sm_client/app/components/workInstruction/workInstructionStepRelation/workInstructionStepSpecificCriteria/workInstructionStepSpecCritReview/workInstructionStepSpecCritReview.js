// LINT_TAG CC75E28D81C3DDADD8F46F3BE788AD6B6F4EDEEB412E9BF1065829C8A5EB9A10
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import specificCriteriaReviewService from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.html!text';

let specificCriteriaReviewComponent = function() {
    return {
        template,
        controller,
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
    .factory('specificCriteriaReviewService', specificCriteriaReviewService.factory);

export default specificCriteriaReview;

