// LINT_TAG B5DCBC23497F8340A43497810603B0E0189823F1561084C7302EFE66F663D2EC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmJobToSkillRelationComponent from './tmJobToSkillRelation.component';
import tmJobToSkillRelationService from './tmJobToSkillRelation.svc';
import skillLevelFindForm from '../../../../../common/skillLevelFindForm/skillLevelFindForm';

let tmJobToSkillRelation = angular.module('tmJobToSkillRelation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        skillLevelFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtoskill.tmjobtoskillrelation', {
                url: '/tmjobtoskillrelation',
                template: '<tmjobtoskillrelation></tmjobtoskillrelation>'
            });
    })
    .directive('tmjobtoskillrelation', tmJobToSkillRelationComponent)
    .factory('tmJobToSkillRelationService', tmJobToSkillRelationService.factory);

export default tmJobToSkillRelation;
