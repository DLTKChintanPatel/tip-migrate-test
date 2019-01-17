// LINT_TAG FF64CB8E6E7A3D82195EC657F7323386C603699EF86C2FCFF8D2AF19C44B6A40
'use strict';
import template from './chLetterTypeClosing.html!text';
import controller from './chLetterTypeClosing.controller';

let chLetterTypeClosingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeClosingComponent;
