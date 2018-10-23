// LINT_TAG FBE4C82E43FC592FCCD3AA57E7EB480DED780F30F1229857992ADA4E7645D1CE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import locationCodeComponent from './locationCode.component';
import 'angular-sanitize';
import locationCodeService from './locationCode.svc';
import locationCodeQuery from './locationCodeQuery/locationCodeQuery';
import locationCodeList from './locationCodeList/locationCodeList';
import locationCodeFormView from './locationCodeFormView/locationCodeFormView';
import locationCodeBinLocation from './locationCodeBinLocation/locationCodeBinLocation';
import locationCodeDomain from './locationCode.domain';

import 'angular-ui-sortable';

let locationCode = angular.module('locationcode', [
    'ui.router',
    'ui.bootstrap',
    locationCodeQuery.name,
    locationCodeList.name,
    locationCodeFormView.name,
    locationCodeBinLocation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.locationcode', {
                abstract: false,
                url: '/locationcode',
                params: {
                    accessType: null,
                },
                template: '<locationcode></locationcode>'
            });
    })
.directive('locationcode', locationCodeComponent)
.factory('locationcodedomain', locationCodeDomain.factory)
.factory('locationcodeservice', locationCodeService.factory)
export default locationCode;
