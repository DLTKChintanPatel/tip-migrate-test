'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riDefaultCriteriaComponent from './riDefaultCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riDefaultCriteriaService from './riDefaultCriteria.svc';
import riDefaultCriteriaDomain from './riDefaultCriteria.domain';

import 'angular-ui-sortable';

let riDefaultCriteria = angular.module('app.ridefaultcriteria', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ridefaultcriteria', {
                //abstract: true,
                url: '/ridefaultcriteria',
                params: {
                    accessType: null,
                },
                template: '<ridefaultcriteria></ridefaultcriteria>'
            });
    })
.directive('ridefaultcriteria', riDefaultCriteriaComponent)
.factory('ridefaultcriteriadomain', riDefaultCriteriaDomain.factory)
.factory('ridefaultcriteriaservice', riDefaultCriteriaService.factory);
export default riDefaultCriteria;