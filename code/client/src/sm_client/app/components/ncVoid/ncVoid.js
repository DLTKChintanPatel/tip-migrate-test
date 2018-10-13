'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncVoidComponent from './ncVoid.component';
import ncVoidService from './ncVoid.svc';
import ncVoidDomain from './ncVoid.domain';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress';
import ncVoidQuery from './ncVoidQuery/ncVoidQuery';
import ncVoidList from './ncVoidList/ncVoidList';
import ncVoidForm from './ncVoidForm/ncVoidForm';
import 'angular-ui-sortable';

let ncVoid = angular.module('app.ncvoid', [
    'ui.router', 'ngSanitize', 'ui.bootstrap', 'app.common',
    ncVoidQuery.name,
    ncVoidList.name,
    ncVoidForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncvoid', {
                abstract: true,
                url: '/ncvoid',
                template: '<ncvoid></ncvoid>'
            });
    })
.directive('ncvoid', ncVoidComponent)
.factory('ncvoiddomain', ncVoidDomain.factory)
.factory('ncvoidservice', ncVoidService.factory);
export default ncVoid;
