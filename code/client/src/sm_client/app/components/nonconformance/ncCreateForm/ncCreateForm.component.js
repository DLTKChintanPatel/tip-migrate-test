'use strict';
import template from './ncCreateForm.html!text';
import controller from './ncCreateForm.controller';

let ncCreateFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncCreateFormComponent;