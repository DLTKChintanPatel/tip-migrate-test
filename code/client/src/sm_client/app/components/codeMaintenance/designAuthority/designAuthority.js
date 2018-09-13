// LINT_TAG 6AA5777CC7309B89DB9778A52330133E46FB76049384A7D2D1C2016284865605
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import designAuthorityComponent from './designAuthority.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import designAuthorityService from './designAuthority.svc';
import designAuthorityQuery from './designAuthorityQuery/designAuthorityQuery';
import designAuthorityList from './designAuthorityList/designAuthorityList';
import designAuthorityFormView from './designAuthorityFormView/designAuthorityFormView';
import designAuthorityDomain from './designAuthority.domain';

import 'angular-ui-sortable';

let designAuthority = angular.module('designauthority', [
    'ui.router',
    'ui.bootstrap',
    designAuthorityQuery.name,
    designAuthorityList.name,
    designAuthorityFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.designauthority', {
                abstract: false,
                url: '/designauthority',
                params: {
                    accessType: null,
                },
                template: '<designauthority></designauthority>'
            });
    })
.directive('designauthority', designAuthorityComponent)
.factory('designauthoritydomain', designAuthorityDomain.factory)
.factory('designauthorityservice', designAuthorityService.factory)
export default designAuthority;