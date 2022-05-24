// LINT_TAG 1337E8D92D977B037C0832DB27BC4A26187774AC3341F3D56099DF77ADD70F34
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import designAuthorityListComponent from './designAuthorityList.component';
import designAuthorityListService from './designAuthorityList.svc';

let designAuthorityList = angular.module('designAuthorityList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.designauthority.designauthoritylist', {
                url: '/designauthoritylist',
                template: '<designauthoritylist></designauthoritylist>'
            });
    })
.directive('designauthoritylist', designAuthorityListComponent)
.factory('designAuthorityListService', designAuthorityListService.factory);

export default designAuthorityList;