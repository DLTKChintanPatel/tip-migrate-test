// LINT_TAG 82BD5018012DE4B72417586DC14545E453ACFD78852EDB1A3573AD4230D326F1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tmLoginIdRelationComponent from './tmLoginIdRelation.component';
import tmLoginIdRelationService from './tmLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let tmLoginIdRelation = angular.module('tmLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', infoDrilldownForm.name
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