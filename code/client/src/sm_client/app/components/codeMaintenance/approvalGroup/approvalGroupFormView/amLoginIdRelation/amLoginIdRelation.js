// LINT_TAG F46AF84EC2128CC74BAED45D6DF2AB3D65DF8E234A547592F2940037AD0ED152
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import amLoginIdRelationComponent from './amLoginIdRelation.component';
import amLoginIdRelationService from './amLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let amLoginIdRelation = angular.module('amLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.amloginidrelation', {
                url: '/amloginidrelation',
                template: '<amloginidrelation></amloginidrelation>'
            });
    })
.directive('amloginidrelation', amLoginIdRelationComponent)
.factory('amLoginIdRelationService', amLoginIdRelationService.factory);

export default amLoginIdRelation;