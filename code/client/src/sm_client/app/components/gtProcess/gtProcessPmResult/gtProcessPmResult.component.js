// LINT_TAG CC99BFB154C3F4C0F621D6F1B09B614BC85AF0BA607636185BC0C7F393ABFB13
'use strict';
import template from './gtProcessPmResult.html!text';
import controller from './gtProcessPmResult.controller';

let gtProcessPmResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessPmResultComponent;
