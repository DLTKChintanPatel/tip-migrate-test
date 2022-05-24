// LINT_TAG 8536269CC007C7A3D8AE01E3A9A763B8F1AF2199C61FF86C0B01E72F902AF8DD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chTypeUiConfigIdentification from './chTypeUiConfigIdentification/chTypeUiConfigIdentification';
import chTypeUiConfigEvaluation from './chTypeUiConfigEvaluation/chTypeUiConfigEvaluation';
import chTypeUiConfigProductComplaint from './chTypeUiConfigProductComplaint/chTypeUiConfigProductComplaint';
import chTypeUiConfigCauseCorrectiveAction from './chTypeUiConfigCauseCorrectiveAction/chTypeUiConfigCauseCorrectiveAction';
import chTypeUiConfigClosure from './chTypeUiConfigClosure/chTypeUiConfigClosure';
import template from './chTypeUiConfig.html-modified.js';
import controller from '../chTypeState.controller';
import languageOptions from "../../../../../common/languageOptions/languageOptions";

let chTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let chTypeUiConfig = angular.module('chTypeUiConfig', [
    'ui.router',
    'ui.bootstrap',
    chTypeUiConfigIdentification.name,
    chTypeUiConfigEvaluation.name,
    chTypeUiConfigProductComplaint.name,
    chTypeUiConfigCauseCorrectiveAction.name,
    chTypeUiConfigClosure.name,
    languageOptions.name
])
    .config(($stateProvider, $urlRouterProvider ) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtypeuiconfig', {
                "abstract": true,
                "url":      '/chtypeuiconfig',
                "template": '<chtypeuiconfig></chtypeuiconfig>'
            });
    })
    .directive('chtypeuiconfig', chTypeUiConfigComponent);

export default chTypeUiConfig;