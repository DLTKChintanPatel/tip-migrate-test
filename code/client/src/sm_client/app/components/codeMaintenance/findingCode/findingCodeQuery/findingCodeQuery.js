// LINT_TAG 6C69467CB08B57E6E01564918EE25F49D0EEA3244FFCFB351B8D28D0BEB559A9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import findingCodeQueryComponent from './findingCodeQuery.component';
import findingCodeQueryService from './findingCodeQuery.svc';

let findingCodeQuery = angular.module('findingCodeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.findingcode.findingcodequery', {
                url: '/findingcodequery',
                template: '<findingcodequery></findingcodequery>'
            });
    })
.directive('findingcodequery', findingCodeQueryComponent)
.factory('findingCodeQueryService', findingCodeQueryService.factory);

export default findingCodeQuery;
