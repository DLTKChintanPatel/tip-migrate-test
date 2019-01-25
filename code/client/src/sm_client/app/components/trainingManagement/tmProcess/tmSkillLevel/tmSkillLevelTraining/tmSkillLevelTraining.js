// LINT_TAG 1062F39359A1E5A2705D7BBDD79C0EFEF55501E51A06750F11C697B300BC6EF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import tmSkillLevelTrainingComponent from './tmSkillLevelTraining.component';
import tmSkillLevelTrainingService from './tmSkillLevelTraining.svc';
import skillLevelFindForm   from '../../../../common/skillLevelFindForm/skillLevelFindForm';


let tmSkillLevelTraining = angular.module('tmSkillLevelTraining', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid','skilllevelfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskilllevel.tmskillleveltraining', {
                url: '/tmskillleveltraining',
                template: '<tmskillleveltraining></tmskillleveltraining>',
            });
    })
.directive('tmskillleveltraining', tmSkillLevelTrainingComponent)
.factory('tmSkillLevelTrainingService', tmSkillLevelTrainingService.factory);

export default tmSkillLevelTraining;