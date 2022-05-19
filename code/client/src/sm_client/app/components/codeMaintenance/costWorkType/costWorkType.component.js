// LINT_TAG 86413DC09F560E56C4B2EA53CE09E657DA825B57F3A885AE5C97CD419AC79CAA
'use strict';
import template from './costWorkType.html-modified.js';
import controller from './costWorkTypeState.controller';

let costWorkTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeComponent;