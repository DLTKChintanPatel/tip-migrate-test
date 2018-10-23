// LINT_TAG 70955418729992B1B428EB44907A2C5789AA1BA9FE52A283C3A3466373F4579E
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