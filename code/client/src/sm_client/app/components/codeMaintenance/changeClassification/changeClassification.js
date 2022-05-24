// LINT_TAG 54D5DDC3F3F4C2D1A7A114616BBB8203B65D4619937BEDA3F80627C35AFAD103
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import changeClassificationComponent from './changeClassification.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import changeClassificationService from './changeClassification.svc';
import changeClassificationQuery from './changeClassificationQuery/changeClassificationQuery';
import changeClassificationList from './changeClassificationList/changeClassificationList';
import changeClassificationFormView from './changeClassificationFormView/changeClassificationFormView';
import changeClassificationDomain from './changeClassification.domain';

import 'angular-ui-sortable';

let changeClassification = angular.module('changeclassification', [
    'ui.router',
    'ui.bootstrap',
    changeClassificationQuery.name,
    changeClassificationList.name,
    changeClassificationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changeclassification', {
                "abstract": true,
                "url":      '/changeclassification',
                "params":   {
                    "accessType": null,
                },
                "template": '<changeclassification></changeclassification>'
            });
    })
    .directive('changeclassification', changeClassificationComponent)
    .factory('changeClassificationDomain', changeClassificationDomain.factory)
    .factory('changeClassificationService', changeClassificationService.factory);
export default changeClassification;