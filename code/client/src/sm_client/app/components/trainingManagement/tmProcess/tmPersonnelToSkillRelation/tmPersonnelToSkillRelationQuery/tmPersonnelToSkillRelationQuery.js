// LINT_TAG 13A06C33EA2A32F6EEDF754FD3A7CFF93327D5DB5AE9B9449333D3192D1C9299
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import tmPersonnelToSkillRelationQueryComponent from './tmPersonnelToSkillRelationQuery.component';
import tmPersonnelToSkillRelationQueryService from './tmPersonnelToSkillRelationQuery.svc';

let tmPersonnelToSkillRelationQuery = angular.module('tmPersonnelToSkillRelationQuery', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.trainingmanagement.tmpersonneltoskillrelation.tmpersonneltoskillrelationquery', {
                url: '/tmpersonneltoskillrelationquery',
                template: '<tmpersonneltoskillrelationquery></tmpersonneltoskillrelationquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('tmpersonneltoskillrelationquery', tmPersonnelToSkillRelationQueryComponent)
.factory('tmPersonnelToSkillRelationQueryService', tmPersonnelToSkillRelationQueryService.factory);

export default tmPersonnelToSkillRelationQuery;