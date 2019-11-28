// LINT_TAG 5DF9A18B212187B6D3618D4181DD74F4049B81201FBD114074F75CB24FC83756
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import specificCriteriaListService from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.html!text';

let specificCriteriaListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaList = angular.module('workOrderStepSpecCritList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritlist', {
                "url":      '/workorderstepspeccritlist',
                "template": '<workorderstepspeccritlist></workorderstepspeccritlist>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('workorderstepspeccritlist', specificCriteriaListComponent)
    .factory('specificCriteriaListService', specificCriteriaListService.factory);

export default specificCriteriaList;