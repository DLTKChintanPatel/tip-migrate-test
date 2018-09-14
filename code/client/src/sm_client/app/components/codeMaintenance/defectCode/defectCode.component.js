// LINT_TAG 4225815B47A3866FD0223D2F81E87F82DF1EA0E4D0D499315825DB6054160CEF
'use strict';
import template from './defectCode.html!text';
import controller from './defectCode.controller';

let defectCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeComponent;