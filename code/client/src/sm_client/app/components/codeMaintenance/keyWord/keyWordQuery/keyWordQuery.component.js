// LINT_TAG 1D56C4DFF2517EDA58E17BA99F29FDC727AF7DCD8BBD47C0E118E0A69C81549C
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;
