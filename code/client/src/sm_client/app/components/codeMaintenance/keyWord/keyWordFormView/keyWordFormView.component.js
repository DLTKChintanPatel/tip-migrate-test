// LINT_TAG CF387277284900B523FE8943FA99ACFDDD9DF497D9AE9B57D2C2654BBD60C32F
'use strict';
import template from './keywordFormView.html!text';
import controller from './keywordFormView.controller';

let keywordFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keywordFormViewComponent;
