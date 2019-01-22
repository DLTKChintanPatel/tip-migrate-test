// LINT_TAG C50770E9AD449F56DFB12C18AA808293B2A18CE4E3CA29364349BAE5DC898071
'use strict';
import template from './classSchedulingList.html!text';
import controller from './classSchedulingList.controller';

let classSchedulingListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default classSchedulingListComponent;
