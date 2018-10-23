// LINT_TAG E9121BF3DD5D95EE563FFC532AC3D0089D1B40BD2FB9C9036D087C6316A2EAE0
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