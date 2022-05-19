// LINT_TAG 1E07E84F0D97C3E77178A3C0254320C48A270ABC4B034AB2859851745D965404
'use strict';
import template from './stockRoomLocationFormView.html-modified.js';
import controller from './stockRoomLocationFormView.controller';

let stockRoomLocationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomLocationFormViewComponent;
