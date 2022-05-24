'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmJobTypeComponent from './tmJobType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmJobTypeService from './tmJobType.svc';
import tmJobTypeQuery from './tmJobTypeQuery/tmJobTypeQuery';
import tmJobTypeList from './tmJobTypeList/tmJobTypeList';
import tmJobTypeFormView from './tmJobTypeFormView/tmJobTypeFormView';
import tmJobTypeDomain from './tmJobType.domain';

import 'angular-ui-sortable';

let tmJobType = angular.module('tmjobtype', [
    'ui.router',
    'ui.bootstrap',
    tmJobTypeQuery.name,
    tmJobTypeList.name,
    tmJobTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmjobtype', {
                abstract: false,
                url: '/tmjobtype',
                params: {
                    accessType: null,
                },
                template: '<tmjobtype></tmjobtype>'
            });
    })
.directive('tmjobtype', tmJobTypeComponent)
.factory('tmjobtypedomain', tmJobTypeDomain.factory)
.factory('tmjobtypeservice', tmJobTypeService.factory)
export default tmJobType;