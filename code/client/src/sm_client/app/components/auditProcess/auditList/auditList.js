// LINT_TAG C2CFECAB62D40F3F62E3AB9EA79333AB9633B770F870A6A5475AB44A1D2AD26B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import PivotGrid from '../../pivotGrid/pivotGrid'
import auditListComponent from './auditList.component';
import auditListService from './auditList.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let auditList = angular.module('auditList', [
	'ui.router','dx','ngSanitize','app.common', 'grid','pivotgrid', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.auditlist', {
                url: '/auditlist',
                template: '<auditlist></auditlist>',
                params: {data: null}
            });
    })
.directive('auditlist', auditListComponent)
.factory('auditListService', auditListService.factory);

export default auditList;
