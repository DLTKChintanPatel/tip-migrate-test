// LINT_TAG BDF82272A6142CA939D579BF702F5FCB5595C4F6EE16BF4F48AF17A715D23E30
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