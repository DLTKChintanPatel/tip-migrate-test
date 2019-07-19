// LINT_TAG 8B0105A13D330F710C9FABFF1FF569CC08F204B48062DF50948C93DDAD473EA8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import exportClassificationComponent from './exportClassification.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import exportClassificationQuery from './exportClassificationQuery/exportClassificationQuery';
import exportClassificationList from './exportClassificationList/exportClassificationList';
import exportClassificationFormView from './exportClassificationFormView/exportClassificationFormView';
import exportClassificationService from './exportClassification.svc';
import exportClassificationDomain from './exportClassification.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let exportClassification = angular.module('exportClassification', [
    'ui.router',
    'ui.bootstrap',
    exportClassificationQuery.name,
    exportClassificationList.name,
    exportClassificationFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.exportclassification', {
                "abstract": true,
                "url":      '/exportclassification',
                "template": '<exportclassification></exportclassification>'
            });
    })
    .directive('exportclassification', exportClassificationComponent)
    .factory('exportClassificationDomain', exportClassificationDomain.factory)
    .factory('exportClassificationService', exportClassificationService.factory);
export default exportClassification;