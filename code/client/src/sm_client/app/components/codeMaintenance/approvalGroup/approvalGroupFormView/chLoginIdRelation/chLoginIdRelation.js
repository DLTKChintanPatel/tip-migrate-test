// LINT_TAG 7BA076DBD7E07F03EB65A3960282F56573EC1556F9850DCE622FD5F251F11D08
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