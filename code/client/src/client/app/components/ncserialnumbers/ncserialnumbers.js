'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ncserialnumbersComponent from './ncserialnumbers.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncserialnumbersModule = angular.module('ncserialnumbers', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncserialnumbers', {
                url: '/ncserialnumbers',
                template: '<ncserialnumbers></ncserialnumbers>'
            });
    })
.directive('ncserialnumbers', ncserialnumbersComponent);

export default ncserialnumbersModule;
