// LINT_TAG EDA1120FF4C816BB7A351DED5A393DC54AE5ECB82618E83C4F7DD09F61DD4DE6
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
