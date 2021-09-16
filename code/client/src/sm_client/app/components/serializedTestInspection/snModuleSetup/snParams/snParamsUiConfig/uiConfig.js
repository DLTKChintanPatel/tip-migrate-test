// LINT_TAG CAE1ECC56878CBCF4EDBFAC6E1A90672BEE684259EE7BB82AA77CE1578723B73
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigTcDetail from './uiConfigTcDetail/uiConfigTcDetail';

import template from './uiConfig.html!text';
import controller from '../snParamsState.controller';

let snParamsUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let snparamsuiconfig = angular.module('snparamsuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigTcDetail.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise( '/' );
    $stateProvider.state('app.snparams.snparamsuiconfig', {
        "abstract": true,
        "url":      '/snparamsuiconfig',
        "template": '<snparamsuiconfig></snparamsuiconfig>'
    });
}).directive('snparamsuiconfig', snParamsUiConfigComponent);

export default snparamsuiconfig;