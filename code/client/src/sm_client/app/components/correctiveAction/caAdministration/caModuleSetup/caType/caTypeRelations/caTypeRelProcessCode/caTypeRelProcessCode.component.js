// LINT_TAG FFF2ED096BD297BEC81D48247F023CD20DC99BAADEBAB4D4E198DF0D51422D17
'use strict';
import template from './caTypeRelProcessCode.html!text';
import controller from './caTypeRelProcessCode.controller';

let caTypeRelProcessCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelProcessCodeComponent;