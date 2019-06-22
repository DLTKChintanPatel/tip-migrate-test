'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetHomeComponent from './assetHome.component';
import assetHomeService from './assetHome.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let assetHomeModule = angular.module('assetHome', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetmanagement.assethome', {
                url: '/assethome',
                params: { data: null },
                template: '<assethome></assethome>'
            });
    })
.directive('assethome', assetHomeComponent)
.factory('assetHomeService', assetHomeService.factory);


export default assetHomeModule;
