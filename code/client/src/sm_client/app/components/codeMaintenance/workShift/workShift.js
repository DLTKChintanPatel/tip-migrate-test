// LINT_TAG C36156EBCCEB94DEF1FAE6ADB1ED0B3AC54DD8D69888CB653464BA960BC9DE2A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workShiftComponent from './workShift.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workShiftQuery from './workShiftQuery/workShiftQuery';
import workShiftList from './workShiftList/workShiftList';
import workShiftFormView from './workShiftFormView/workShiftFormView';
import workShiftService from './workShift.svc';
import workShiftDomain from './workShift.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let workShift = angular.module('workShift', [
    'ui.router',
    'ui.bootstrap',
    workShiftQuery.name,
    workShiftList.name,
    workShiftFormView.name,
    messageDialogBox.name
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