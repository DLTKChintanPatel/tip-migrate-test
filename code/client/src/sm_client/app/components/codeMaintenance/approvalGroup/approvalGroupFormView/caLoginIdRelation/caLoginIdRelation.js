// LINT_TAG 20685F8EE0186FC4B476DC85A13A65082A63DCE296D3205649A189D448B82C19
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