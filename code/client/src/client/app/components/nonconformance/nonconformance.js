'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';


import nonconformanceComponent from './nonconformance.component';
import ncClosure from './ncClosure/ncClosure';
import ncCreate from './ncCreate/ncCreate';
import ncHeader from './ncHeader/ncHeader';
import ncList from './ncList/ncList';
import ncReassign from './ncReassign/ncReassign';
import ncSecurityGroupLoginId from './ncSecurityGroupLoginId/ncSecurityGroupLoginId';
import ncSerialNumberList from './ncSerialNumberList/ncSerialNumberList';
import ncSerialNumbersAllocateCreate from './ncSerialNumbersAllocateCreate/ncSerialNumbersAllocateCreate';
import ncSerialNumbersAssign from './ncSerialNumbersAssign/ncSerialNumbersAssign';
import ncTaskPlan from './ncTaskPlan/ncTaskPlan';
import ncQtySelect from './ncQtySelect/ncQtySelect';
import ncdomain from './nonconformance.domain';
import ncDispositionManager from './ncDispositionManager/ncDispositionManager';

let nonconformanceModule = angular.module('app.nonconformance', [
        'ui.router',
        'ui.bootstrap',
        ncClosure.name,
        ncCreate.name,
        ncHeader.name,
        ncList.name,
        ncReassign.name,
        ncSecurityGroupLoginId.name,
        ncSerialNumberList.name,
        ncSerialNumbersAllocateCreate.name,
        ncSerialNumbersAssign.name,
        ncTaskPlan.name,
        ncQtySelect.name,
        ncDispositionManager.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance', {
                abstract: true,
                url: '/nonconformance',
                template: '<nonconformance></nonconformance>'
            });
    })
    .directive('nonconformance', nonconformanceComponent)
    .factory('ncdomain', ncdomain.factory);
export default nonconformanceModule;
