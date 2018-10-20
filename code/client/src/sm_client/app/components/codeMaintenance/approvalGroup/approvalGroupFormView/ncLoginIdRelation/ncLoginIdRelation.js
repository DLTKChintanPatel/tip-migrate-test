// LINT_TAG BED9288B8240CD683FD7011F4CEF51346C195C3F2E6FC0B814D87188C2493B6C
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