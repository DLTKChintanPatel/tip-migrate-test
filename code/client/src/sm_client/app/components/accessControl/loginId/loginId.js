// LINT_TAG B1F9D6339959EB70D8539609FE8F80FCC525CB70A290B874C80A852F661BED7D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import loginIdComponent from './loginId.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import loginIdService from './loginId.svc';
import loginIdQuery from './loginIdQuery/loginIdQuery';
import loginIdList from './loginIdList/loginIdList';
import loginIdDomain from './loginId.domain';
import loginIdDetails from './loginIdDetails/loginIdDetails'
import currentBusinessUnit from './currentBusinessUnit/currentBusinessUnit'

import 'angular-ui-sortable';

let loginId = angular.module('app.accessControl.loginId', [
    'ui.router',
    'ui.bootstrap',
    loginIdQuery.name,
    loginIdList.name,
    loginIdDetails.name,
    currentBusinessUnit.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid', {
                abstract: true,
                url: '/loginid',
                template: '<loginid></loginid>'
            });
    })
.directive('loginid', loginIdComponent)
.factory('loginIdDomain', loginIdDomain.factory)
.factory('loginIdService', loginIdService.factory);
export default loginId;
