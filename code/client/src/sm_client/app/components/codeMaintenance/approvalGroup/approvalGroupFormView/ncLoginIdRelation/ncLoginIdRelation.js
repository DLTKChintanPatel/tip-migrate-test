// LINT_TAG 5F1CF8FBA3D1D23F13818753BA3E1E1265FEF2399E20A593914FF4A4831E7374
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