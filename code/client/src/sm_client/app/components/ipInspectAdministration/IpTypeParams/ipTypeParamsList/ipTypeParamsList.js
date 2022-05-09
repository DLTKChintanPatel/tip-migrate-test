// LINT_TAG 2239ABA1913CAAC699B7F05446439B544D408634989590F6CC7CB250519205CB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsListComponent from './ipTypeParamsList.component';
import ipTypeParamsListService from './ipTypeParamsList.svc';

let ipTypeParamsList = angular.module('ipTypeParamsList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamslist', {
                url: '/iptypeparamslist',
                template: '<iptypeparamslist></iptypeparamslist>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('iptypeparamslist', ipTypeParamsListComponent)
.factory('ipTypeParamsListService', ipTypeParamsListService.factory);

export default ipTypeParamsList;