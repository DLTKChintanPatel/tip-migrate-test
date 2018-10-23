// LINT_TAG CDF3E1E0A0F068E116FE4DAFE47ED5866BCB63352E7F5F82034A2F88E65F6661
'use strict';
import template from './locationCodeQuery.html!text';
import controller from './locationCodeQuery.controller';

let locationCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeQueryComponent;
