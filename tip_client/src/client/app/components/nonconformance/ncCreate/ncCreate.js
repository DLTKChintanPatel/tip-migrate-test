'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncCreateComponent from './ncCreate.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import NCCreateService from './ncCreate.svc'

let ncCreateModule = angular.module('ncCreate', [
	'ui.router', 'ui.bootstrap', NCCreateService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nccreate', {
                url: '/nccreate',
                template: '<nccreate></nccreate>',
                params: {
                    ncCreateObj : null, /*This parameter is used to pass the current state of the ncCreate controller.
                                        The original intent was to save the current state of ncCreate screen across multiple screens within the create workflow. */
                    nonconformanceListDto: null,      /*This parameter is intended to be used to pull or create a new Nonconformance.*/
                    ncSerial: [],
                    ipStateData: null,    //Stores the state of IP Criteria Select for multiple generation of NC from IP looping.
                    fromState: null,
                    readOnly: false
                }
            });
    })
.directive('nccreate', ncCreateComponent);

export default ncCreateModule;

