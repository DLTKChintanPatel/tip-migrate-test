// LINT_TAG 8FC06D4B2AC153F5A72FB6CD2F3C3CB4F5E31961BF7706599035EB8506221521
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