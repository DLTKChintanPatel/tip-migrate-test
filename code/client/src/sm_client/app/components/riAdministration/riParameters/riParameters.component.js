// LINT_TAG A7A184154A47AE8BAFC73DD910358E0654B0808F0C104882CBC79AD80912AFD8
'use strict';
import template from './riParameters.html-modified.js';
import controller from './riParametersState.controller';

let riParametersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riParametersComponent;