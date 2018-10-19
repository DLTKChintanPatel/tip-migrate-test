// LINT_TAG E9E12FE19C73FBA4BA5D854AFFDC3AE2745EFC24603DC07F0A8F5A6D6BB82C1B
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
