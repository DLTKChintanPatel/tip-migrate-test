// LINT_TAG 66AE7F81B7A44F96122B6F4D1A0576921A0E6677ABE6362DC2C611FC1FB6975C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCATypeRelationComponent from './amTypeCATypeRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let amTypeCATypeRelationModule = angular.module('amTypeCATypeRelation', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('amTypeCATypeRelation', {
                url: '/amTypeCATypeRelation',
                template: '<amTypeCATypeRelation></amTypeCATypeRelation>'
            });
    })
.directive('amTypeCATypeRelation', amTypeCATypeRelationComponent);

export default amTypeCATypeRelationModule;
