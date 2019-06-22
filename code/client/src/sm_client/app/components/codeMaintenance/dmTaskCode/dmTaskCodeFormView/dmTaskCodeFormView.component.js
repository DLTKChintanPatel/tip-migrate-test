// LINT_TAG 9AFFC489EB7EC2D8257C5F813BE331E68C13EC5183BAB0CF2BCB15231D5F082C
'use strict';
import template from './dmTaskCodeFormView.html!text';
import controller from './dmTaskCodeFormView.controller';

let dmTaskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskCodeFormViewComponent;
