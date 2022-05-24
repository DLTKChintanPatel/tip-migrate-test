// LINT_TAG 7B8B1FD3A36C9F85EDE7E5E27E3754ABD1EE5BB759A65E1FC508852E854C84DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import defectCodeFormViewComponent from './defectCodeFormView.component';
import defectCodeFormViewService from './defectCodeFormView.svc';

let defectCodeFormView = angular.module('defectCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectcode.defectcodeformview', {
                url: '/defectcodeformview',
                template: '<defectcodeformview></defectcodeformview>'
            });
    })
.directive('defectcodeformview', defectCodeFormViewComponent)
.factory('defectCodeFormViewService', defectCodeFormViewService.factory);

export default defectCodeFormView;