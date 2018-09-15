// LINT_TAG ECCC02F9E5638993DA88CCB0F6C0497FAE433EFA61AD03AA09481A0A979D09B6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import defectLocationComponent from './defectLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import defectLocationService from './defectLocation.svc';
import defectLocationQuery from './defectLocationQuery/defectLocationQuery';
import defectLocationList from './defectLocationList/defectLocationList';
import defectLocationFormView from './defectLocationFormView/defectLocationFormView';
import defectLocationDomain from './defectLocation.domain';

import 'angular-ui-sortable';

let defectLocation = angular.module('defectlocation', [
    'ui.router',
    'ui.bootstrap',
    defectLocationQuery.name,
    defectLocationList.name,
    defectLocationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectlocation', {
                abstract: false,
                url: '/defectlocation',
                params: {
                    accessType: null,
                },
                template: '<defectlocation></defectlocation>'
            });
    })
.directive('defectlocation', defectLocationComponent)
.factory('defectlocationdomain', defectLocationDomain.factory)
.factory('defectlocationservice', defectLocationService.factory)
export default defectLocation;