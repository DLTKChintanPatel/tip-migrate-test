// LINT_TAG 1FC5A907E353F6E8D3D357C82B9F2F77A21A882B210FC8D888FFC4A8E0FC8527
'use strict';
import template from './costWorkTypeFormView.html-modified.js';
import controller from './costWorkTypeFormView.controller';

let costWorkTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeFormViewComponent;
