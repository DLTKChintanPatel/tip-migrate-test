// LINT_TAG E01B6068156ACB8EDDCE4B74506EAAD50926EECE238C4854C4C9634503A8940D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import defectLocationComponent from './defectLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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