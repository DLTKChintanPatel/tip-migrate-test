'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipInspectIdentComponent from './ipInspectIdent.component';
import ipInspectIdentService from './ipInspectIdent.svc';

let IpInspectIdent = angular.module('ipinspectident', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'locationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectident', {
                url: '/ipinspectident',
                template: '<ipinspectident></ipinspectident>'
            });
    })
.directive('ipinspectident', ipInspectIdentComponent)
.factory('ipInspectIdentService', ipInspectIdentService.factory);

export default IpInspectIdent;