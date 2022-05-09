// LINT_TAG 490B783BE61318D1B02E060925F3FD1D15C2C9CC26AD2725F1FA0ADD434F8DFE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import designAuthorityComponent from './designAuthority.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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