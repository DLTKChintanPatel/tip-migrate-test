// LINT_TAG 79618B23043A51DAC3354D16B1B2C33E6F63F3AAE415D6BA259E55B1C82412AF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import dmLoginIdRelationComponent from './dmLoginIdRelation.component';
import dmLoginIdRelationService from './dmLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let dmLoginIdRelation = angular.module('dmLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.dmloginidrelation', {
                url: '/dmloginidrelation',
                template: '<dmloginidrelation></dmloginidrelation>'
            });
    })
.directive('dmloginidrelation', dmLoginIdRelationComponent)
.factory('dmLoginIdRelationService', dmLoginIdRelationService.factory);

export default dmLoginIdRelation;