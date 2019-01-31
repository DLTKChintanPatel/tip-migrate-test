// LINT_TAG 24CC784A8FDCDF8FEFCF76D9E68942476BCDB8B32779EC96D5EE42B97F7FE22F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import tmSkillRelationListComponent from './tmSkillRelationList.component';
import tmSkillRelationListService from './tmSkillRelationList.svc';
import skillLevelFindForm   from '../../../../common/skillLevelFindForm/skillLevelFindForm';


let tmSkillRelationList = angular.module('tmSkillRelationList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid','skilllevelfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist', {
                url: '/tmskillrelationlist',
                template: '<tmskillrelationlist></tmskillrelationlist>',
            });
    })
.directive('tmskillrelationlist', tmSkillRelationListComponent)
.factory('tmSkillRelationListService', tmSkillRelationListService.factory);

export default tmSkillRelationList;