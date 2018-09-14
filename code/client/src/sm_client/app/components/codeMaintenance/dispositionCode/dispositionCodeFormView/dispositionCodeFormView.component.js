// LINT_TAG 7A467589EABDB49DC9FCC577643C445DE3403A315A2497B5C589B280AA9E7C82
'use strict';
import template from './dispositionCodeFormView.html!text';
import controller from './dispositionCodeFormView.controller';

let dispositionCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeFormViewComponent;
