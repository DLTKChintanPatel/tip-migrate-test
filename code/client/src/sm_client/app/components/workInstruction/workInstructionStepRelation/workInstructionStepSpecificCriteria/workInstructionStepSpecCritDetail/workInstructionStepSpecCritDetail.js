// LINT_TAG C503FA1D7D71B1891D08E3BD28550E768452C822B05B576ED1DDD4AAA1582A2C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import specificCriteriaDetailService from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.html-modified.js';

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