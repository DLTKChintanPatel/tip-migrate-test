// LINT_TAG C7878612B5594F6540F632124684C2339D666457FAE7A6A46B70AAAC37467E6C
'use strict';
import template from './programCodeFormView.html!text';
import controller from './programCodeFormView.controller';

let programCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeFormViewComponent;
