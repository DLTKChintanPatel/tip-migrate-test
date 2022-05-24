// LINT_TAG 3BFD70C717C2B0FA29CA31C732DA10DBA627258E6E6C4AF023ECBDD17F78DE7E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmTrainingTypeComponent from './tmTrainingType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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