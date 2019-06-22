// LINT_TAG E11B5A907E72503A5ACCA490328EE1A399AFF07FCA8AFCC275A75ED0ABA80E52
'use strict';
import template from './uiConfiguration.html!text';
import controller from '../riParametersState.controller';

let uiConfigurationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default uiConfigurationComponent;
