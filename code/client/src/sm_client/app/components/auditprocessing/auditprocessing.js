'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import auditProcessingComponent from './auditprocessing.component';
import auditList from './auditList/auditList';
import AuditProcessingDomain from './auditprocessing.domain';

import attachmentBarModule from '../attachmentBar/attachmentBar';


let auditprocessingModule = angular.module('app.auditprocessing',[
    'attachmentBar',
    'ui.router',
    'ui.bootstrap',
     auditList.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocessing', {
                abstract: true,
                url: '/auditprocessing',
                template: '<auditprocessing></auditprocessing>'
            });
    })
    .directive('auditprocessing', auditProcessingComponent)
    .factory('auditdomain', AuditProcessingDomain.factory);


export default auditprocessingModule;
