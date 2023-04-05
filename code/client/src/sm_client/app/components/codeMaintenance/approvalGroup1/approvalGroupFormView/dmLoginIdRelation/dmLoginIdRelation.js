// LINT_TAG 2B2F33C1F0CF8FBCD0D58BB6AAA7A1A4090818C7CB014497A29A3CD7782CC993
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import dmLoginIdRelationComponent from './dmLoginIdRelation.component';
import dmLoginIdRelationService from './dmLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let dmLoginIdRelation = angular.module('dmLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', infoDrilldownForm.name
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