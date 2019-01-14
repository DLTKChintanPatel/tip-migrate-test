// LINT_TAG C9E6950F4CA7CAF353EB1548272FDEECCE495C07969FB2F86832B01759E9C868
'use strict';
import template from './environmentFormView.html!text';
import controller from './environmentFormView.controller';

let environmentFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentFormViewComponent;
