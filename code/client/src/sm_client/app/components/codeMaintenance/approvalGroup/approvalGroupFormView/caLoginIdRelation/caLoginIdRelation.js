// LINT_TAG 39634EC9607E25B4D2629C23A3F06B7585A233F9BD1D39D7184AED66E1DC7620
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import caLoginIdRelationComponent from './caLoginIdRelation.component';
import caLoginIdRelationService from './caLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let caLoginIdRelation = angular.module('caLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.caloginidrelation', {
                url: '/caloginidrelation',
                template: '<caloginidrelation></caloginidrelation>'
            });
    })
.directive('caloginidrelation', caLoginIdRelationComponent)
.factory('caLoginIdRelationService', caLoginIdRelationService.factory);

export default caLoginIdRelation;