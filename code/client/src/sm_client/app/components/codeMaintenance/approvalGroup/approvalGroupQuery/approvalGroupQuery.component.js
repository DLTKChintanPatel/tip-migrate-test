// LINT_TAG A48A12B2D0A13B4B3D4833A4718F587E8606E33243731341DFDFB50368324CBF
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
