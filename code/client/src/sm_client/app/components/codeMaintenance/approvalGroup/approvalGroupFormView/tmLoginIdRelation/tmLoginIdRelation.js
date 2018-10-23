// LINT_TAG 4836E0D512DE75AF1DBCC45C0A63F9FF2546AF2D99FBBE49472ED5139A4E2DC4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import tmLoginIdRelationComponent from './tmLoginIdRelation.component';
import tmLoginIdRelationService from './tmLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let tmLoginIdRelation = angular.module('tmLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.tmloginidrelation', {
                url: '/tmloginidrelation',
                template: '<tmloginidrelation></tmloginidrelation>'
            });
    })
.directive('tmloginidrelation', tmLoginIdRelationComponent)
.factory('tmLoginIdRelationService', tmLoginIdRelationService.factory);

export default tmLoginIdRelation;