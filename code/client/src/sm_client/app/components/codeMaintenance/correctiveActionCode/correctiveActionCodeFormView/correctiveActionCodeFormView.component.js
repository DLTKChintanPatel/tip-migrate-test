// LINT_TAG 84C0A49DF803954C560A513651A6DBAFB7830968FA1FF8180033DB0996EDC115
'use strict';
import template from './correctiveActionCodeFormView.html!text';
import controller from './correctiveActionCodeFormView.controller';

let correctiveActionCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeFormViewComponent;
