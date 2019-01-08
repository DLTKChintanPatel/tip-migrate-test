// LINT_TAG D5CE055C50A86796855F3C9EFBBA2927BCA79954C912F4E1A468FF868DB7ADA5
'use strict';
import template from './tmPersonnelTypeQuery.html!text';
import controller from './tmPersonnelTypeQuery.controller';

let tmPersonnelTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeQueryComponent;
