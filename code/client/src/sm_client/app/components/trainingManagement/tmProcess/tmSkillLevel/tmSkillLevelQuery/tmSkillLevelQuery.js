// LINT_TAG 13A06C33EA2A32F6EEDF754FD3A7CFF93327D5DB5AE9B9449333D3192D1C9299
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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