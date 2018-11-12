// LINT_TAG 2BAB6D9060F1810A076C422E5158BE3793BB79A35C1A7E0A3933A0EDB372D052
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