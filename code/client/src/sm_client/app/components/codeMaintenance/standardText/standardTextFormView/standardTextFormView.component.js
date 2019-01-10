// LINT_TAG 765F21E388E4FCB4802F2DB283921646C5342F1795104893CE1A2D570D971D27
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
