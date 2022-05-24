// LINT_TAG 93CB9944A01E3FC2E75AC2900BF455B0594B62025DDE84A7FDBCDEC9E04753BC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmJobToSkillComponent from './tmJobToSkill.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmJobToSkillQuery from './tmJobToSkillQuery/tmJobToSkillQuery';
import tmJobToSkillList from './tmJobToSkillList/tmJobToSkillList';
import tmJobToSkillRelation from './tmJobToSkillRelation/tmJobToSkillRelation';
import tmJobToSkillService from './tmJobToSkill.svc';
import tmJobToSkillDomain from './tmJobToSkill.domain';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';
let tmJobToSkill = angular.module('tmJobToSkill', [
        'ui.router',
        'ui.bootstrap',
        tmJobToSkillQuery.name,
        tmJobToSkillList.name,
        tmJobToSkillRelation.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtoskill', {
                abstract: true,
                url: '/tmjobtoskill',
                template: '<tmjobtoskill></tmjobtoskill>'
            });
    })
    .directive('tmjobtoskill', tmJobToSkillComponent)
    .factory('tmJobToSkillDomain', tmJobToSkillDomain.factory)
    .factory('tmJobToSkillService', tmJobToSkillService.factory)
export default tmJobToSkill;
