// LINT_TAG 8C7231D1D2F821AD0EA259E3F93624D7CD85230A03D9D2822D534DEF7F4FFF01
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
