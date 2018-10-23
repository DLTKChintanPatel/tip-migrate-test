// LINT_TAG 638650BD5F13AC0ADC1CA8F860724339091CBCA1540A71D840B5012CFF61B18D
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
