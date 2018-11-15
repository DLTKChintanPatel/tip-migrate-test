// LINT_TAG 2D8B4D9B45B807729CF57B23310639276F1C409E5F670DF553B52F9766B58DC0
'use strict';
import template from './caTypeRelCauseCode.html!text';
import controller from './caTypeRelCauseCode.controller';

let caTypeRelCauseCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCauseCodeComponent;