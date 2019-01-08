// LINT_TAG 8E754F9415FF10F3E7C9CED6D34EEE7F81CE2E5486048B30A4F222E23ECB8855
'use strict';
import template from './chIdentification.html!text';
import controller from './chIdentification.controller';

let chIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chIdentificationComponent;
