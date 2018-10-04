// LINT_TAG 489950C2EA26F16246D696CD0F452BF3B9AA035C7031EB02779E8E6F7815C739
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workShiftComponent from './workShift.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workShiftQuery from './workShiftQuery/workShiftQuery';
import workShiftList from './workShiftList/workShiftList';
import workShiftFormView from './workShiftFormView/workShiftFormView';
import workShiftService from './workShift.svc';
import workShiftDomain from './workShift.domain';

import 'angular-ui-sortable';

let workShift = angular.module('workShift', [
    'ui.router',
    'ui.bootstrap',
    workShiftQuery.name,
    workShiftList.name,
    workShiftFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workshift', {
                abstract: true,
                url: '/workshift',
                template: '<workshift></workshift>'
            });
    })
.directive('workshift', workShiftComponent)
.factory('workShiftDomain', workShiftDomain.factory)
.factory('workShiftService', workShiftService.factory)
export default workShift;