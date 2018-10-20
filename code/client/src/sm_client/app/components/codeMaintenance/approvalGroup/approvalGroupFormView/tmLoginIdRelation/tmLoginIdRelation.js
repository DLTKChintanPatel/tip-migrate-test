// LINT_TAG C750B1A65F5FEC8D0AB9106108BC24D2AAEAAFDFFC65D5832EAC2697253B550A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import tmLoginIdRelationComponent from './tmLoginIdRelation.component';
import tmLoginIdRelationService from './tmLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let tmLoginIdRelation = angular.module('tmLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.tmloginidrelation', {
                url: '/tmloginidrelation',
                template: '<tmloginidrelation></tmloginidrelation>'
            });
    })
.directive('tmloginidrelation', tmLoginIdRelationComponent)
.factory('tmLoginIdRelationService', tmLoginIdRelationService.factory);

export default tmLoginIdRelation;