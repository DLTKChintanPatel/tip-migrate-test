// LINT_TAG DF727B8B496EA3F4ECA036BE085DEE54B413132D948F2C466AB70549459E7AD7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import specificCriteriaReviewService from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.html-modified.js';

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

