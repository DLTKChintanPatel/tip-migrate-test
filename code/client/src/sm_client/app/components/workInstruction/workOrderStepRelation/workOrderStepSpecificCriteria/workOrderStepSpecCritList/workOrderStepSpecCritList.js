// LINT_TAG 117AD19711389B481517DDCF19628782857845C9F0AB83B9C8236FAD6581D9F9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import specificCriteriaListService from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.html-modified.js';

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