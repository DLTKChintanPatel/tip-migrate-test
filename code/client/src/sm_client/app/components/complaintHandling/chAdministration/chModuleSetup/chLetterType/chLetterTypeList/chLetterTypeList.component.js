// LINT_TAG EA681411C5364F3A11EA701F675C2FD941DF96F49031A99DA03D42EF4C1F6D11
'use strict';
import template from './chLetterTypeList.html!text';
import controller from './chLetterTypeList.controller';

let chLetterTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeListComponent;
