// LINT_TAG 43DE10B29F9B7589FF58142881A62EAE36414F6EAEBBEED8B20AF49820056A5C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import ncLoginIdRelationComponent from './ncLoginIdRelation.component';
import ncLoginIdRelationService from './ncLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let ncLoginIdRelation = angular.module('ncLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.ncloginidrelation', {
                url: '/ncloginidrelation',
                template: '<ncloginidrelation></ncloginidrelation>'
            });
    })
.directive('ncloginidrelation', ncLoginIdRelationComponent)
.factory('ncLoginIdRelationService', ncLoginIdRelationService.factory);

export default ncLoginIdRelation;