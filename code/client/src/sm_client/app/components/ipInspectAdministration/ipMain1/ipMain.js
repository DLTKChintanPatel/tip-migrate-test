// LINT_TAG 5B6EA0A8CB4ABC1E355DA70BCE648E93A949A03FB2546CF4AAF0D62540621ADF
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

import ipMainDomain from './ipMain.domain';
import ipMainService from './ipMain.svc';
import ipMainComponent from './ipMain.component';
import ipMainList from './ipMainList/ipMainList';
import ipMainIdent from './ipMainIdent/ipMainIdent';
import ipMainSerial from './ipMainSerial/ipMainSerial';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let ipMainModule = angular.module('app.ipmain', [
    'ui.router',
    'ui.bootstrap',
    ipMainList.name,
    ipMainIdent.name,
    ipMainSerial.name,
    messageDialogBox.name,
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.ipmain', {
            "abstract": true,
            "url":      '/ipmain',
            "template": '<ipmain></ipmain>'
        });
    })
    .directive('ipmain', ipMainComponent)
    .factory('ipMainDomain', ipMainDomain.factory)
    .factory('ipMainService', ipMainService.factory);

export default ipMainModule;
