// LINT_TAG EEA1E968D92D58F405F73DAFA91FF34B098F5781646967A9E61E9B1144EE18E2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import amLoginIdRelationComponent from './amLoginIdRelation.component';
import amLoginIdRelationService from './amLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let amLoginIdRelation = angular.module('amLoginIdRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.amloginidrelation', {
                url: '/amloginidrelation',
                template: '<amloginidrelation></amloginidrelation>'
            });
    })
.directive('amloginidrelation', amLoginIdRelationComponent)
.factory('amLoginIdRelationService', amLoginIdRelationService.factory);

export default amLoginIdRelation;