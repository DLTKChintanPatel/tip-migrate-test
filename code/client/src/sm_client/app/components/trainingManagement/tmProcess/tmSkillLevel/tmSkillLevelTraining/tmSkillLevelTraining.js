// LINT_TAG ED66BC513DCBB4ADED54E0DAB035046DF9E77DBBDECBF2FF7443BF95F2A63E6D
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
import trainingTypeFindForm   from '../../../../common/trainingTypeFindForm/trainingTypeFindForm';
import skillClassificationFindForm   from '../../../../common/skillClassificationFindForm/skillClassificationFindForm';
import courseTemplateFindForm   from '../../../../common/courseTemplateFindForm/courseTemplateFindForm';


let tmSkillLevelTraining = angular.module('tmSkillLevelTraining', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid','skilllevelfindform','trainingtypefindform','skillclassificationfindform','coursetemplatefindform'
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