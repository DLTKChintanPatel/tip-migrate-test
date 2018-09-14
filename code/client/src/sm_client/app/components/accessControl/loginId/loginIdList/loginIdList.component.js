// LINT_TAG 764338A4D179C4EF24EFE86516EBE2B36864DDD87618038617B55EC38B4DA915
'use strict';
import template from './loginIdList.html!text';
import controller from './loginIdList.controller';

let loginIdListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdListComponent;
