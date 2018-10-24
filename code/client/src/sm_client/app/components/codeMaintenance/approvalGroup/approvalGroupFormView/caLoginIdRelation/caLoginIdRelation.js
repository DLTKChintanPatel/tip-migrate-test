// LINT_TAG 4FF6EA95A17764088F35BA631D25EEF5774B05060864B65A177A28165FA1910B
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