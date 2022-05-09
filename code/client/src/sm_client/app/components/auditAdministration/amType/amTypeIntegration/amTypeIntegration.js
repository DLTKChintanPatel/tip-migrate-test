// LINT_TAG ABD6938B068A0C4E6E71C21275B5F6C69960F8F38B3E460A70FEEB605D01CB4D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeIntegrationComponent from './amTypeIntegration.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let amTypeIntegrationModule = angular.module('app.amtype.amtypeintegration', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypeintegration', {
                url: '/amtypeintegration',
                template: '<amtypeintegration></amtypeintegration>'
            });
    })
.directive('amtypeintegration', amTypeIntegrationComponent);

export default amTypeIntegrationModule;
