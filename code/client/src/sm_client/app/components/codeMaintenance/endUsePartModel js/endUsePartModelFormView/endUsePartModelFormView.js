// LINT_TAG 403F09AB5D266BC9E9D453419B2B6779907C1256144EF39110C5708B9F46D0EC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import endUsePartModelFormViewComponent from './endUsePartModelFormView.component';
import endUsePartModelFormViewService from './endUsePartModelFormView.svc';

let endUsePartModelFormView = angular.module('endUsePartModelFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.endusepartmodel.endusepartmodelformview', {
                "url":      '/endusepartmodelformview',
                "template": '<endusepartmodelformview></endusepartmodelformview>'
            });
    })
    .directive('endusepartmodelformview', endUsePartModelFormViewComponent)
    .factory('endUsePartModelFormViewService', endUsePartModelFormViewService.factory);

export default endUsePartModelFormView;