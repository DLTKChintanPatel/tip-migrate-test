// LINT_TAG B3C0BABB2B21A05BA4A2F12B12F2630827812E296B2D55422A6C2E7DD0473771
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmSkillLevelComponent from './tmSkillLevel.component';
import 'angular-sanitize';
import tmSkillLevelService from './tmSkillLevel.svc';
import tmSkillLevelQuery from './tmSkillLevelQuery/tmSkillLevelQuery';
import tmSkillLevelList from './tmSkillLevelList/tmSkillLevelList';
import tmSkillLevelDetail from './tmSkillLevelDetail/tmSkillLevelDetail';
import tmSkillLevelTraining from './tmSkillLevelTraining/tmSkillLevelTraining';
import tmSkillLevelDomain from './tmSkillLevel.domain';
import Grid from '../../../grid/grid';
import * as dx from 'devextreme/dist/js/dx.all';

import 'angular-ui-sortable';

let tmSkillLevel = angular.module('app.tmskilllevel', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    tmSkillLevelQuery.name,
    tmSkillLevelList.name,
    tmSkillLevelDetail.name,
    tmSkillLevelTraining.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskilllevel', {
                "abstract": true,
                "url":      '/tmskilllevel',
                "template": '<tmskilllevel></tmskilllevel>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('tmskilllevel', tmSkillLevelComponent)
    .factory('tmskillleveldomain', tmSkillLevelDomain.factory)
    .factory('tmskilllevelservice', tmSkillLevelService.factory);
export default tmSkillLevel;
