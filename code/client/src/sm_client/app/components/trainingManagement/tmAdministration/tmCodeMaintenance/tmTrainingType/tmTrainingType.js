// LINT_TAG 6DD95E6D92BC86EE8DF85C0EBDE13DBA4562AB16B7739A0DC0FCA93CA952D827
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmTrainingTypeComponent from './tmTrainingType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmTrainingTypeService from './tmTrainingType.svc';
import tmTrainingTypeQuery from './tmTrainingTypeQuery/tmTrainingTypeQuery';
import tmTrainingTypeList from './tmTrainingTypeList/tmTrainingTypeList';
import tmTrainingTypeFormView from './tmTrainingTypeFormView/tmTrainingTypeFormView';
import tmTrainingTypeDomain from './tmTrainingType.domain';

import 'angular-ui-sortable';

let tmTrainingType = angular.module('tmtrainingtype', [
    'ui.router',
    'ui.bootstrap',
    tmTrainingTypeQuery.name,
    tmTrainingTypeList.name,
    tmTrainingTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmtrainingtype', {
                abstract: false,
                url: '/tmtrainingtype',
                params: {
                    accessType: null,
                },
                template: '<tmtrainingtype></tmtrainingtype>'
            });
    })
.directive('tmtrainingtype', tmTrainingTypeComponent)
.factory('tmtrainingtypedomain', tmTrainingTypeDomain.factory)
.factory('tmtrainingtypeservice', tmTrainingTypeService.factory)
export default tmTrainingType;