// LINT_TAG 88EA6E8F09171C04C87099FD0AF7E469D35509AD45CDDF0757B5A03CE6D68FBC
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMainSerialComponent from './ipMainSerial.component';
import ipMainSerialService from './ipMainSerial.svc';
import TwoPaneForm from '../../../common/twoPaneForm/twoPaneForm';

let ipMainSerial = angular.module('ipmainserial', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    'twopaneform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.ipmain.ipmainserial', {
                "url":      '/ipmainserial',
                "template": '<ipmainserial></ipmainserial>'
            });
    })
    .directive('ipmainserial', ipMainSerialComponent)
    .factory('ipMainSerialService', ipMainSerialService.factory);

export default ipMainSerial;