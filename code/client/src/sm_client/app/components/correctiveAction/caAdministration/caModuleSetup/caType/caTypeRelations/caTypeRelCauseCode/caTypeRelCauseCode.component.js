// LINT_TAG 8FAAD0C24A390908B62ABB680CA6AC8C36B3EAFCC67B0105285F789A8ADDE9DB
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