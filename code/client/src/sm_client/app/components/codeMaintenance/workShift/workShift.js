// LINT_TAG 25BA935D77E02ACA368A92AEF2C1140CDFFBB63FABA5C09197375DDE93C4F351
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