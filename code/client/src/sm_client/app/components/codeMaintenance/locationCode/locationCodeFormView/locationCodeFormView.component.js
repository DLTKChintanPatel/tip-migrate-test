// LINT_TAG 8389673568CE558549C5A36F043207FC0FE7D60D8CEAD60682F412CE722126A5
'use strict';
import template from './locationCodeFormView.html!text';
import controller from './locationCodeFormView.controller';

let locationCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeFormViewComponent;
