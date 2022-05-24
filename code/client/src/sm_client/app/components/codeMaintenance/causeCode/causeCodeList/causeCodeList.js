// LINT_TAG F319A52CDB807A8D0A56C55EBC5191B6C1B1A92D848B55E737AA2475C65EBA34
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import causeCodeListComponent from './causeCodeList.component';
import causeCodeListService from './causeCodeList.svc';

let causeCodeList = angular.module('causeCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.causecode.causecodelist', {
                url: '/causecodelist',
                template: '<causecodelist></causecodelist>'
            });
    })
.directive('causecodelist', causeCodeListComponent)
.factory('causeCodeListService', causeCodeListService.factory);

export default causeCodeList;