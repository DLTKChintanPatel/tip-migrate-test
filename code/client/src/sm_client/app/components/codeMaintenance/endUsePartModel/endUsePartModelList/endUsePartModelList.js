// LINT_TAG 83086686C3DAD7D1FFEDE97B7BE3100A6F76863B2B3103DC4AF0B116EE47CCD9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import endUsePartModelListComponent from './endUsePartModelList.component';
import endUsePartModelListService from './endUsePartModelList.svc';

let endUsePartModelList = angular.module('endUsePartModelList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.endusepartmodel.endusepartmodellist', {
                "url":      '/endusepartmodellist',
                "template": '<endusepartmodellist></endusepartmodellist>'
            });
    })
    .directive('endusepartmodellist', endUsePartModelListComponent)
    .factory('endUsePartModelListService', endUsePartModelListService.factory);

export default endUsePartModelList;