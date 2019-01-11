// LINT_TAG DE7BC573956D9FA79B55BE22C053E02504EC844D0AAEEC5DF1DEF05B34384244
'use strict';
import template from './standardText.html!text';
import controller from './standardTextState.controller';

let standardTextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextComponent;