// LINT_TAG D1D08F36B603E0E8952A6D3624999CD3F4BC466528CFC845CD01AE37503B672B
'use strict';
import template from './approvalGroupQuery.html!text';
import controller from './approvalGroupQuery.controller';

let approvalGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupQueryComponent;
