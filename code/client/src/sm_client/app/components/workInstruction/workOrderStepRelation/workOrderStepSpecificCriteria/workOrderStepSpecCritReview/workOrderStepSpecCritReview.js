// LINT_TAG D2A3C10D0629B96828EE311449BCA05C58EF100E32D0A055BE5B499E07B7AB47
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

