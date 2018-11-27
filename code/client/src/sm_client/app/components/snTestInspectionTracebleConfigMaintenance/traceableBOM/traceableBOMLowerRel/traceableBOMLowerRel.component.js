// LINT_TAG 30A94E2196882D2CB4FEEC96EE5D9D98C6665AF33727A371E59CEF05754A1FFB
'use strict';
import template from './traceableBOMLowerRel.html!text';
import controller from './traceableBOMLowerRel.controller';

let traceableBOMLowerRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default traceableBOMLowerRelComponent;
