// LINT_TAG F21D46F93792155B3316F54ED6D8C359005169967B8049C98700274F18229174
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amTypeComponent from './amType.component';
import amTypeService from './amType.svc';
import amTypeDomain from './amType.domain';
import amTypeList from './amTypeList/amTypeList';
import amTypeActivation from './amTypeActivation/amTypeActivation';
import amTypeIntegration from './amTypeIntegration/amTypeIntegration';
import amTypeUiConfig from './amTypeUiConfig/amTypeUiConfig';

let amType = angular.module('app.amType', [
        'ui.router',
        'ui.bootstrap',
        amTypeList.name,
        amTypeActivation.name,
        amTypeUiConfig.name,
        amTypeIntegration.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype', {
                abstract: true,
                url: '/amtype',
                template: '<amtype></amtype>'
            });
    })
    .directive('amtype', amTypeComponent)
    .factory('amTypeDomain', amTypeDomain.factory)
    .factory('amTypeService', amTypeService.factory)
    
export default amType;