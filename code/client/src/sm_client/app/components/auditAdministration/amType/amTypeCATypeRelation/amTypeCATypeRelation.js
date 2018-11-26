// LINT_TAG 469881979C1A4EF8571BFEFF17A0CFAFCCD678F98B4F46E572080ABB4E959F1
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
