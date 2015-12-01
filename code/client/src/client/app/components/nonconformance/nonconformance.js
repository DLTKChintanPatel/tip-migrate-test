'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import nonconformanceComponent from './nonconformance.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

import list from './list/list';
import assignSerialNumbers from './assignSerialNumbers/assignSerialNumbers';
import header from './header/header';
import serialNumberList from './serialNumberList/serialNumberList';
import create from './create/create';
import securityGroupLoginId from './securityGroupLoginId/securityGroupLoginId';
import allocateCreateSerialNumbers from './allocateCreateSerialNumbers/allocateCreateSerialNumbers';
import closure from './closure/closure';
import taskPlan from './taskPlan/taskPlan';
import reassign from './reassign/reassign';


let nonconformanceModule = angular.module('nonconformance', [
    'ui.router', 
    'ui.bootstrap',
    allocateCreateSerialNumbers.name,
    assignSerialNumbers.name,
    closure.name,
    create.name,
    header.name,
    list.name,
    reassign.name,
    securityGroupLoginId.name,
    serialNumberList.name,
    taskPlan.name,    
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance', {
                url: '/nonconformance',
                template: '<nonconformance></nonconformance>'
            });
    })
.directive('nonconformance', nonconformanceComponent);

export default nonconformanceModule;
