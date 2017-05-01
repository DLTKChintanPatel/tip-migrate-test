'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import auditModuleComponent from './auditmodule.component';
import AuditModuleDomain from './auditmodule.domain';

import attachmentBarModule from '../attachmentBar/attachmentBar';


let auditModule = angular.module('app.auditmodule',[
    'attachmentBar',
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditmodule', {
                abstract: true,
                url: '/auditmodule',
                template: '<auditmodule></auditmodule>'
            });
    })
    .directive('auditModule', auditModuleComponent)
    .factory('auditModule', IpInspectionDomain.factory);


export default auditModule;
