// LINT_TAG B32F41547340E3090F01AEF19429947CF2CA4E554A21F79DFFCACADF69EFEA1C
'use strict';
import template from './chLetterType.html!text';
import controller from './chLetterTypeState.controller';

let chLetterTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeComponent;