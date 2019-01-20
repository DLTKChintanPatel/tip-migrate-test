// LINT_TAG 517D3E5DB0C367F4C75D1D0B1CB03AEE0E294FD86247AF6A9ED7D178976F2276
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
