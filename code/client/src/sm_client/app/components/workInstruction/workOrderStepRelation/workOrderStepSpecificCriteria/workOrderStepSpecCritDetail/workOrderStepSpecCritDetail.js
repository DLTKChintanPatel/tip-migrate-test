// LINT_TAG D096D9B529296F58A6A2EA29834A4FB93DF625E1577F7CBDB88D774CC7AF7D05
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
// import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.controller';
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

let specificCriteriaDetail = angular.module('workOrderStepSpecCritDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritdetail', {
                "url":      '/workorderstepspeccritdetail',
                "template": '<workorderstepspeccritdetail></workorderstepspeccritdetail>'
            });
    })
    .directive('workorderstepspeccritdetail', specificCriteriaDetailComponent)
    .factory('specificCriteriaDetailService', SpecificCriteriaFormViewService.factory);

export default specificCriteriaDetail;