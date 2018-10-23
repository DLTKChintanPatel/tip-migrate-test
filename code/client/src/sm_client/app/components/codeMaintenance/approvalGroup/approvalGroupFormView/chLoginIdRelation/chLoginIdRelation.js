// LINT_TAG 1C9CFB7751359146F7621381813E15191B5B2D4FABE215EA9F0CE0F64E25DF5A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import chLoginIdRelationComponent from './chLoginIdRelation.component';
import chLoginIdRelationService from './chLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let chLoginIdRelation = angular.module('chLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.chloginidrelation', {
                url: '/chloginidrelation',
                template: '<chloginidrelation></chloginidrelation>'
            });
    })
.directive('chloginidrelation', chLoginIdRelationComponent)
.factory('chLoginIdRelationService', chLoginIdRelationService.factory);

export default chLoginIdRelation;