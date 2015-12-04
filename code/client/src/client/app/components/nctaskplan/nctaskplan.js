'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import nctaskplanComponent from './nctaskplan.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let nctaskplanModule = angular.module('nctaskplan', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nctaskplan', {
                url: '/nctaskplan',
                template: '<nctaskplan></nctaskplan>'
            });
    })
.directive('nctaskplan', nctaskplanComponent);

export default nctaskplanModule;
