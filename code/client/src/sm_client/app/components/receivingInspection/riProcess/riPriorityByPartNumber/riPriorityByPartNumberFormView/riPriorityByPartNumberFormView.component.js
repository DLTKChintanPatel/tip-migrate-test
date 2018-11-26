// LINT_TAG AE8C7B8EF55E1783089EA141EE659395FE33A84A4279CA70230AF9CC8BC8991
'use strict';
import template from './riPriorityByPartNumberFormView.html!text';
import controller from './riPriorityByPartNumberFormView.controller';

let riPriorityByPartNumberFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberFormViewComponent;
