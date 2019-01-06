// LINT_TAG 37E9EACD35A68469D26157C08C687482853F7F2ABD92FEB22250436D09852891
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