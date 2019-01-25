// LINT_TAG B0E8E9674B02FF3C4577D54C7F46ABBFF99C8C65C21946EF8E1205EC3AADF254
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import gtProcessIdentComponent from './gtProcessIdent.component';
import gtProcessIdentService from './gtProcessIdent.svc';

let gtProcessIdent = angular.module('gtprocessident', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocessident', {
                url: '/gtprocessident',
                template: '<gtprocessident></gtprocessident>'
            });
    })
.directive('gtprocessident', gtProcessIdentComponent)
.factory('gtProcessIdentService', gtProcessIdentService.factory);

export default gtProcessIdent;