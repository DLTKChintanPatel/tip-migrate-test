// LINT_TAG 6BC102E56B64E1034DCDDD7914B446407DB1E1E2C92CF84AD40B740D31EA7682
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

let specificCriteriaList = angular.module('workInstructionStepSpecCritList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist', {
                "url":      '/workinstructionstepspeccritlist',
                "template": '<workinstructionstepspeccritlist></workinstructionstepspeccritlist>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('workinstructionstepspeccritlist', specificCriteriaListComponent)
    .factory('specificCriteriaListService', specificCriteriaListService.factory);

export default specificCriteriaList;