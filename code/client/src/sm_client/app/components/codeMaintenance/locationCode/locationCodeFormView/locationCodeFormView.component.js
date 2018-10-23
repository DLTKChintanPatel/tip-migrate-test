// LINT_TAG EDDF123B99B1CBE804238E4B5924BEEC1AE31E76D1478340550AEC6A5FB4CF77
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
