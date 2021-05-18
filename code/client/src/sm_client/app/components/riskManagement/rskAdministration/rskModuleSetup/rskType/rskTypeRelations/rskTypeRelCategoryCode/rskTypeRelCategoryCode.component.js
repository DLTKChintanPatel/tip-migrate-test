// LINT_TAG B3816FC9A793DD2C79A8CA3C5A72929E84A76F58F8518B38EC635485DC603A15
'use strict';
import template from './rskTypeRelCategoryCode.html!text';
import controller from './rskTypeRelCategoryCode.controller';

let rskTypeRelCategoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeRelCategoryCodeComponent;