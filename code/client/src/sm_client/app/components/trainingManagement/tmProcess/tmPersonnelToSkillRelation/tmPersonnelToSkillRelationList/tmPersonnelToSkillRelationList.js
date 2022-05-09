// LINT_TAG B26B79D7AB8210A34626E436D3448CD629AEB2828497DB97076F19F82B71440F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                params: {
                    accessType : null, 
                },
            });
    })
.directive('tmpersonneltoskillrelationlist', tmPersonnelToSkillRelationListComponent)
.factory('tmPersonnelToSkillRelationListService', tmPersonnelToSkillRelationListService.factory);

export default tmPersonnelToSkillRelationList;