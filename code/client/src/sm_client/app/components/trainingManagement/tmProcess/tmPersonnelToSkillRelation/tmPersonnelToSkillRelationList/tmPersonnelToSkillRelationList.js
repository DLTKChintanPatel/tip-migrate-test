// LINT_TAG 24CC784A8FDCDF8FEFCF76D9E68942476BCDB8B32779EC96D5EE42B97F7FE22F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import tmPersonnelToSkillRelationListComponent from './tmPersonnelToSkillRelationList.component';
import tmPersonnelToSkillRelationListService from './tmPersonnelToSkillRelationList.svc';

let tmPersonnelToSkillRelationList = angular.module('tmPersonnelToSkillRelationList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonneltoskillrelation.tmpersonneltoskillrelationlist', {
                url: '/tmpersonneltoskillrelationlist',
                template: '<tmpersonneltoskillrelationlist></tmpersonneltoskillrelationlist>',
            });
    })
.directive('tmpersonneltoskillrelationlist', tmPersonnelToSkillRelationListComponent)
.factory('tmPersonnelToSkillRelationListService', tmPersonnelToSkillRelationListService.factory);

export default tmPersonnelToSkillRelationList;