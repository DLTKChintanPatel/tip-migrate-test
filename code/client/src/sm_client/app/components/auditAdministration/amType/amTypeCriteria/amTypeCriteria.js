// LINT_TAG FDD23B821EA2B6EE7646F271223027F50E47B6215172D2C72B9BC6AC4E78DA3E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCriteriaComponent from './amTypeCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let amTypeCriteriaModule = angular.module('app.amtype.amtypecriteria', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypecriteria', {
                url: '/amtypecriteria',
                template: '<amtypecriteria></amtypecriteria>'
            });
    })
.directive('amtypecriteria', amTypeCriteriaComponent);

export default amTypeCriteriaModule;
