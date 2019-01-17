// LINT_TAG 7800131D7960CF605984C7938841AE80D348F0FCFC7F7E159F6F42CD7E7BADCC
'use strict';
import template from './chLetterTypeGeneral.html!text';
import controller from './chLetterTypeGeneral.controller';

let chLetterTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeGeneralComponent;
