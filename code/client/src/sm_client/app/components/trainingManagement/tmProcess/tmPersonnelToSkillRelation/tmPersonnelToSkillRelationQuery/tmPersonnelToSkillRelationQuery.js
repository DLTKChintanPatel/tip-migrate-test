// LINT_TAG FA7DAC5265AB6045A0CF687463554DD7ED22E659AD58A922F48C7E4BF4B20686
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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