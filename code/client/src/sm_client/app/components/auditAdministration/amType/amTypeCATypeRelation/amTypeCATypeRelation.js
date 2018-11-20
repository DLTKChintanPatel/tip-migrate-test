// LINT_TAG CD318967592F785F8F1B93A5877D277E25A75E57DF607C14C9D39F9E56AC9EE1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCATypeRelationComponent from './amTypeCATypeRelation.component';
import amTypeCATypeRelationService from './amTypeCATypeRelation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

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
