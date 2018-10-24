// LINT_TAG AB4103009D3504F282A0FEB86BD162B38E2846F924601D9E481ACC02CA812DCC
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