// LINT_TAG F46BD453FDEA24D8F9E525C735FAA6384DE3EC61E7C727A8406B4B68FED91A36
'use strict';
import template from './factoryCodeFormView.html!text';
import controller from './factoryCodeFormView.controller';

let factoryCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeFormViewComponent;
