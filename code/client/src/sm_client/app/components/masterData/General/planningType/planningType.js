// LINT_TAG 404CC87C7EE54AD854D1F596154C3816BF42CAFB8C428E9580ED23F313A80383
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import planningTypeComponent from './planningType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import planningTypeQuery from './planningTypeQuery/planningTypeQuery';
import planningTypeList from './planningTypeList/planningTypeList';
import planningTypeFormView from './planningTypeFormView/planningTypeFormView';
import planningTypeService from './planningType.svc';
import planningTypeDomain from './planningType.domain';

import 'angular-ui-sortable';

let planningType = angular.module('planningType', [
    'ui.router',
    'ui.bootstrap',
    planningTypeQuery.name,
    planningTypeList.name,
    planningTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.planningtype', {
                abstract: true,
                url: '/planningtype',
                template: '<planningtype></planningtype>'
            });
    })
.directive('planningtype', planningTypeComponent)
.factory('planningTypeDomain', planningTypeDomain.factory)
.factory('planningTypeService', planningTypeService.factory)
export default planningType;
