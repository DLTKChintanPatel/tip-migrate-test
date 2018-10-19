// LINT_TAG E126972A709F7E3A6CF6FBCC3DAFAAFD3F2EA5DFECBFFAC7FF3AF319C7EC0A6E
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

let ncLoginIdRelation = angular.module('ncLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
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