// LINT_TAG 51DBB1FD5292E3F9F7E342E10902CAF068B00C33A42E67D387EBF9413DE0D9D8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmPersonnelTypeComponent from './tmPersonnelType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmPersonnelTypeService from './tmPersonnelType.svc';
import tmPersonnelTypeQuery from './tmPersonnelTypeQuery/tmPersonnelTypeQuery';
import tmPersonnelTypeList from './tmPersonnelTypeList/tmPersonnelTypeList';
import tmPersonnelTypeFormView from './tmPersonnelTypeFormView/tmPersonnelTypeFormView';
import tmPersonnelTypeDomain from './tmPersonnelType.domain';

import 'angular-ui-sortable';

let tmPersonnelType = angular.module('tmpersonneltype', [
    'ui.router',
    'ui.bootstrap',
    tmPersonnelTypeQuery.name,
    tmPersonnelTypeList.name,
    tmPersonnelTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmpersonneltype', {
                abstract: false,
                url: '/tmpersonneltype',
                params: {
                    accessType: null,
                },
                template: '<tmpersonneltype></tmpersonneltype>'
            });
    })
.directive('tmpersonneltype', tmPersonnelTypeComponent)
.factory('tmpersonneltypedomain', tmPersonnelTypeDomain.factory)
.factory('tmpersonneltypeservice', tmPersonnelTypeService.factory)
export default tmPersonnelType;