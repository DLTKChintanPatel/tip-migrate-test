'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import fracasComponent from './fracas.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fracasService from './fracas.svc';
import fracasQuery from './fracasQuery/fracasQuery';
import fracasList from './fracasList/fracasList';
import fracasFormView from './fracasFormView/fracasFormView';
import fracasDomain from './fracas.domain';

import 'angular-ui-sortable';

let fracas = angular.module('fracas', [
    'ui.router',
    'ui.bootstrap',
    fracasQuery.name,
    fracasList.name,
    fracasFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.fracas', {
                "abstract": false,
                "url":      '/fracas',
                "params":   {
                    "accessType": null,
                },
                "template": '<fracas></fracas>'
            });
    })
    .directive('fracas', fracasComponent)
    .factory('fracasdomain', fracasDomain.factory)
    .factory('fracasservice', fracasService.factory);
export default fracas;