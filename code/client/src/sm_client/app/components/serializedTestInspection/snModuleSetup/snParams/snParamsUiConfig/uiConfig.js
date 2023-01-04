// LINT_TAG 56E4E61019EBD1E7DCCDAE600DACE5EB40C79731722C59AB77BE81A77F41DCF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigTcDetail from './uiConfigTcDetail/uiConfigTcDetail';

import template from './uiConfig.html-modified.js';
import controller from '../snParamsState.controller';
import languageOptions from "../../../../common/languageOptions/languageOptions";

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
    uiConfigTcDetail.name,
    languageOptions.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise( '/' );
    $stateProvider.state('app.snparams.snparamsuiconfig', {
        "abstract": true,
        "url":      '/snparamsuiconfig',
        "template": '<snparamsuiconfig></snparamsuiconfig>'
    });
}).directive('snparamsuiconfig', snParamsUiConfigComponent);

export default snparamsuiconfig;