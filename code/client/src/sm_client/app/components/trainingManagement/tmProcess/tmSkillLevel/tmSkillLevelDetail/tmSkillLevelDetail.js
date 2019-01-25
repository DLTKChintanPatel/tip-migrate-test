// LINT_TAG 1062F39359A1E5A2705D7BBDD79C0EFEF55501E51A06750F11C697B300BC6EF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import tmSkillLevelDetailComponent from './tmSkillLevelDetail.component';
import tmSkillLevelDetailService from './tmSkillLevelDetail.svc';

let tmSkillLevelDetail = angular.module('tmSkillLevelDetail', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskilllevel.tmskillleveldetail', {
                url: '/tmskillleveldetail',
                template: '<tmskillleveldetail></tmskillleveldetail>',
            });
    })
.directive('tmskillleveldetail', tmSkillLevelDetailComponent)
.factory('tmSkillLevelDetailService', tmSkillLevelDetailService.factory);

export default tmSkillLevelDetail;