// LINT_TAG 42E433C4E09C9443BA7E56C67F73434E522A5C29C3A8CA6AFA90EE976EFBAE06
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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