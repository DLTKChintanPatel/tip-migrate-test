// LINT_TAG 315DA8CFE9698AD85D2A3FAB5A4B3D932A63CD8D925B09905B38A19EE362AE1D
'use strict';
import template from './eventLocationFormView.html!text';
import controller from './eventLocationFormView.controller';

let eventLocationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationFormViewComponent;
