// LINT_TAG 722F2ECA96E4484AB1D8F4D90C3BE6205C129AE3B5444B66DAAE5A779BBECCCD
'use strict';
import template from './standardTextFormView.html!text';
import controller from './standardTextFormView.controller';

let standardTextFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextFormViewComponent;
