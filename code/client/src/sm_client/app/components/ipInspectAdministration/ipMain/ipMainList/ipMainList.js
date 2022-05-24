// LINT_TAG DEF0728CFEF9D11AEAD4E9137F686C0890F99A5BCA37CBB635167D7FE0289F1A
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMainListComponent from './ipMainList.component';
import ipMainListService from './ipMainList.svc';

let ipMainList = angular.module('ipmainlist', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.ipmain.ipmainlist', {
            "url":      '/ipmainlist',
            "template": '<ipmainlist></ipmainlist>'
        });
    })
    .directive('ipmainlist', ipMainListComponent)
    .factory('ipMainListService', ipMainListService.factory);

export default ipMainList;