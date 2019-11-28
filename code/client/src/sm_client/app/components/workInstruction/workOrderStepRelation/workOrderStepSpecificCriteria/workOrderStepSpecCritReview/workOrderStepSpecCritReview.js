// LINT_TAG E277A2D5E747290875DCB4F79A05581C4B54DEF950B733568ACDE3C087E543B9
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

let  specificCriteriaReview = angular.module('workOrderStepSpecCritReview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritreview', {
                "url":      '/workorderstepspeccritreview',
                "template": '<workorderstepspeccritreview></workorderstepspeccritreview>'
            });
    })
    .directive('workorderstepspeccritreview', specificCriteriaReviewComponent)
    .factory('specificCriteriaReviewService', specificCriteriaReviewService.factory);

export default specificCriteriaReview;

