// LINT_TAG 47D11377BF9F882C525854E146B34729F8928699DA88B75A7764AB9F14B0675B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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