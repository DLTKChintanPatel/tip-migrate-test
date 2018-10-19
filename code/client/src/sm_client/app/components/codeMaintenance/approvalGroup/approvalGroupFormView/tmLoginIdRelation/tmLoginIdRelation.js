// LINT_TAG E34361A1C32B79DCE490EC07D8E9D5FE8A1FD20F20F558C5917D3D5B5094E5EA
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