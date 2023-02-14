// LINT_TAG 7B6F43A60C5E5EBAA355E3919F0FAE57668C15D37410D0058CA93DC8A7CFA885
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
// import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.controller';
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
    .factory('specificCriteriaReviewService', SpecificCriteriaReviewService.factory);

export default specificCriteriaReview;

