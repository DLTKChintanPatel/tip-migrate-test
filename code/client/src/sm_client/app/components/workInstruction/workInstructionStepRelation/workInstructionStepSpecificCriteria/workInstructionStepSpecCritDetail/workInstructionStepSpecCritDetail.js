// LINT_TAG CBFFD691F410942147149C5851C3312336B803BB1461A7EBD7D1438CFC294180
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import specificCriteriaDetailService from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.html!text';

let specificCriteriaDetailComponent = function() {
    return {
        template,
        controller,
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
    .factory('specificCriteriaDetailService', specificCriteriaDetailService.factory);

export default specificCriteriaDetail;