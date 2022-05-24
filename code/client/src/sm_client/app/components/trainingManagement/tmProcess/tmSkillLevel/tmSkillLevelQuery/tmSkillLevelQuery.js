// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tmSkillLevelQueryComponent from './tmSkillLevelQuery.component';
import tmSkillLevelQueryService from './tmSkillLevelQuery.svc';

let tmSkillLevelQuery = angular.module('tmSkillLevelQuery', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskilllevel.tmskilllevelquery', {
                url: '/tmskilllevelquery',
                template: '<tmskilllevelquery></tmskilllevelquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('tmskilllevelquery', tmSkillLevelQueryComponent)
.factory('tmSkillLevelQueryService', tmSkillLevelQueryService.factory);

export default tmSkillLevelQuery;