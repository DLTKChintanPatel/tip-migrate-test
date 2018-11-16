// LINT_TAG FB5807C47CBAA034FDCF04164AE55E43C14556E014913E5A9F1D5D14635CB6C6
'use strict';
import template from './validation.html!text';
import controller from './validation.controller';

let validationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default validationComponent;
