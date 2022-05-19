// LINT_TAG D0ADD30A777966F774CA4A1E7B45F27F24146F7B230E08F73C8C32EA71EB09DB
'use strict';
import template from './correctiveActionCodeFormView.html-modified.js';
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
