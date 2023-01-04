// LINT_TAG CE0E2187BFBE2DDA6A5D5805B0BA61BA7AD521FC273CC40528B4AE581B7807C5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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