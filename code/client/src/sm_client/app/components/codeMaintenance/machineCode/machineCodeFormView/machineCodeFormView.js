// LINT_TAG E810BDBE7D6C7E90D76392CB6596F5B43875BFDB77335FD689D5FBA745D334DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import machineCodeFormViewComponent from './machineCodeFormView.component';
import machineCodeFormViewService from './machineCodeFormView.svc';

let machineCodeFormView = angular.module('machineCodeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.machinecode.machinecodeformview', {
                url: '/machinecodeformview',
                template: '<machinecodeformview></machinecodeformview>'
            });
    })
.directive('machinecodeformview', machineCodeFormViewComponent)
.factory('machineCodeFormViewService', machineCodeFormViewService.factory);

export default machineCodeFormView;