'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import complaintCodeComponent from './complaintCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import complaintCodeService from './complaintCode.svc';
import complaintCodeQuery from './complaintCodeQuery/complaintCodeQuery';
import complaintCodeList from './complaintCodeList/complaintCodeList';
import complaintCodeFormView from './complaintCodeFormView/complaintCodeFormView';
import complaintCodeDomain from './complaintCode.domain';

import 'angular-ui-sortable';

let complaintCode = angular.module('complaintcode', [
    'ui.router',
    'ui.bootstrap',
    complaintCodeQuery.name,
    complaintCodeList.name,
    complaintCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.complaintcode', {
                abstract: false,
                url: '/complaintcode',
                params: {
                    accessType: null,
                },
                template: '<complaintcode></complaintcode>'
            });
    })
.directive('complaintcode', complaintCodeComponent)
.factory('complaintcodedomain', complaintCodeDomain.factory)
.factory('complaintcodeservice', complaintCodeService.factory)
export default complaintCode;