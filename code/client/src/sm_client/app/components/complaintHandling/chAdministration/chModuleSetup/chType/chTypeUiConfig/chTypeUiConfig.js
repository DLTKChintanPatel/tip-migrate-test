// LINT_TAG 93A244ED3A40A570409CCB6D0BBCACB5E618E63C687252071EDB6C0A5FBA111E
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