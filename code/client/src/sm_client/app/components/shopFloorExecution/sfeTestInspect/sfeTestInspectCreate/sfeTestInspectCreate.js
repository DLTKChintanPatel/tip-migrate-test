'use strict';
import angular from 'angular';
import 'angular-ui-router';
import sfeTestInspectCreateComponent from './sfetestinspectcreate.component';
import sfeTestInspectCreateService from './sfetestinspectcreate.svc';
import sfeTestInspectDomain from './sfeTestInspectCreate.domain';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import attachmentBarModule from '../../../attachmentBar/attachmentBar';

let sfeTestInspectCreateModule = angular.module('sfetestinspectcreate', [
	'attachmentBar', 
    'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate', {
                url: '/sfetestinspectcreate',
                params: { ncsn: null },
                template: '<sfetestinspectcreate></sfetestinspectcreate>'
                })
    })
    .directive('sfetestinspectcreate', sfeTestInspectCreateComponent)
    .factory('sfeTestInspectDomain', sfeTestInspectDomain.factory)
    .factory('sfeTestInspectCreateService',sfeTestInspectCreateService.factory);

export default sfeTestInspectCreateModule;
