// LINT_TAG A7C9052A70E295A3EA9C8E448E6BEEB0AB92BD12FFF8FA3860AE0B0595D29D8B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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