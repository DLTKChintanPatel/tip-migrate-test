// LINT_TAG ACD74C22238D5E33F6ECFF91175B1AEBBF52116C8DBF5EB6CA887516D945E52D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chTypeUiConfigIdentification from './chTypeUiConfigIdentification/chTypeUiConfigIdentification';
import chTypeUiConfigEvaluation from './chTypeUiConfigEvaluation/chTypeUiConfigEvaluation';
import chTypeUiConfigProductComplaint from './chTypeUiConfigProductComplaint/chTypeUiConfigProductComplaint';
import template from './chTypeUiConfig.html!text';
import controller from '../chTypeState.controller';

let chTypeUiConfigComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

let chTypeUiConfig = angular.module('chTypeUiConfig', [
    'ui.router',
    'ui.bootstrap',
    chTypeUiConfigIdentification.name,
    chTypeUiConfigEvaluation.name,
    chTypeUiConfigProductComplaint.name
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