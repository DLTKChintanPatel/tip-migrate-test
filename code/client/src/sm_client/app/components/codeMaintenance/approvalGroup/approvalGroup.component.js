// LINT_TAG EC79B58DE0961002F12F711146592D20B791F2076764058A151D1E415C6006AB
'use strict';
import template from './approvalGroup.html-modified.js';
import controller from './approvalGroupState.controller';

let approvalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupComponent;