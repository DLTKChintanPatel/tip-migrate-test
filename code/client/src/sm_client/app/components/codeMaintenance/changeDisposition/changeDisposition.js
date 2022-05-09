// LINT_TAG 54D5DDC3F3F4C2D1A7A114616BBB8203B65D4619937BEDA3F80627C35AFAD103
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import changeDispositionComponent from './changeDisposition.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import changeDispositionService from './changeDisposition.svc';
import changeDispositionQuery from './changeDispositionQuery/changeDispositionQuery';
import changeDispositionList from './changeDispositionList/changeDispositionList';
import changeDispositionFormView from './changeDispositionFormView/changeDispositionFormView';
import changeDispositionDomain from './changeDisposition.domain';

import 'angular-ui-sortable';

let changeDisposition = angular.module('changedisposition', [
    'ui.router',
    'ui.bootstrap',
    changeDispositionQuery.name,
    changeDispositionList.name,
    changeDispositionFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changedisposition', {
                "abstract": true,
                "url":      '/changedisposition',
                "params":   {
                    "accessType": null,
                },
                "template": '<changedisposition></changedisposition>'
            });
    })
    .directive('changedisposition', changeDispositionComponent)
    .factory('changeDispositionDomain', changeDispositionDomain.factory)
    .factory('changeDispositionService', changeDispositionService.factory);
export default changeDisposition;