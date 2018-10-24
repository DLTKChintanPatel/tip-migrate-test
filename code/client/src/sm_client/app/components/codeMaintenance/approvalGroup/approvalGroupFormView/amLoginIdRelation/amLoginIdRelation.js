// LINT_TAG E504AA7E59B6CCA9A7D1B907F4BAE7DCEC50C6A7AE5BDBA9575E4654159B3B3B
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