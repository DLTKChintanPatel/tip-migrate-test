// LINT_TAG 3F2F1FF4C802BEFF5F6019EE8145C16C47A38B150481AFAA1C0B942FD24DEC48
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCATypeRelationComponent from './amTypeCATypeRelation.component';
import amTypeCATypeRelationService from './amTypeCATypeRelation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let amTypeCATypeRelationModule = angular.module('app.amtype.amtypecatyperelation', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypecatyperelation', {
                url: '/amtypecatyperelation',
                template: '<amtypecatyperelation></amtypecatyperelation>'
            });
    })
.factory('amTypeCATypeRelationService', amTypeCATypeRelationService.factory)
.directive('amtypecatyperelation', amTypeCATypeRelationComponent);

export default amTypeCATypeRelationModule;
