// LINT_TAG F877E41CAAA69DD22DCE07CE7F1AA90B47DD3E626B0E6CE70E1A5774F7F198E9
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
import template from './chTypeUiConfig.html!text';
import controller from '../chTypeState.controller';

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
    chTypeUiConfigClosure.name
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