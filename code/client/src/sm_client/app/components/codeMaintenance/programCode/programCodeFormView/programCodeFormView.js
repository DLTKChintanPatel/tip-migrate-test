// LINT_TAG 94E7C6B9DC807AA5DB52E1DE591752B0C2348ACB36EF5BC85DD3C45429630DE5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import programCodeFormViewComponent from './programCodeFormView.component';
import programCodeFormViewService from './programCodeFormView.svc';

let programCodeFormView = angular.module('programCodeFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodeformview', {
                "url":      '/programcodeformview',
                "template": '<programcodeformview></programcodeformview>'
            });
    })
    .directive('programcodeformview', programCodeFormViewComponent)
    .factory('programCodeFormViewService', programCodeFormViewService.factory);

export default programCodeFormView;