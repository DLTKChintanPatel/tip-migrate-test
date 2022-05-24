// LINT_TAG 5FD5EAE84650D82B7BCBA954D877BF0AAF33D9F18F6C3E7DCDA431CAFC9A61FD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import manufacturerComponent from './manufacturer.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import manufacturerQuery from './manufacturerQuery/manufacturerQuery';
import manufacturerList from './manufacturerList/manufacturerList';
import manufacturerFormView from './manufacturerFormView/manufacturerFormView';
import manufacturerService from './manufacturer.svc';
import manufacturerDomain from './manufacturer.domain';
import countryCodeFindForm from "../../common/countryCodeFindForm/countryCodeFindForm";

import 'angular-ui-sortable';
let manufacturer = angular.module('manufacturer', [
        'ui.router',
        'ui.bootstrap',
        manufacturerQuery.name,
        manufacturerList.name,
        manufacturerFormView.name,
        countryCodeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturer', {
                abstract: true,
                url: '/manufacturer',
                template: '<manufacturer></manufacturer>'
            });
    })
    .directive('manufacturer', manufacturerComponent)
    .factory('manufacturerDomain', manufacturerDomain.factory)
    .factory('manufacturerService', manufacturerService.factory)
export default manufacturer;
