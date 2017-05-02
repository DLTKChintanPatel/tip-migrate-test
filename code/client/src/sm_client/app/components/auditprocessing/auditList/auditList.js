'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import auditListComponent from './auditlist.component';
import AuditListService from './auditList.svc';
import Grid from '../../grid/grid';

let auditListModule = angular.module('auditlist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocessing.auditlist', {
                url: '/auditlist',
                template: '<auditlist></auditlist>'
            });
    })
    .directive('auditlist', auditListComponent)
    .factory('auditListService', AuditListService.factory);

export default auditListModule;
