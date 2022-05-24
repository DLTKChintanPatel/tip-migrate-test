// LINT_TAG FD9DC71D706A7BBFBCDBEFD215562AF4D8B977134C323E201E70DFAC7DE23976
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import PivotGrid from '../../pivotGrid/pivotGrid'
import auditListComponent from './auditList.component';
import auditListService from './auditList.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let auditList = angular.module('auditList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', PivotGrid.name, 'infodrilldownform'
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
