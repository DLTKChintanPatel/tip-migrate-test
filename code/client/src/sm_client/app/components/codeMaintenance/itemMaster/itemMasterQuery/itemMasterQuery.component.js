// LINT_TAG C139B2D48B0A6DF138290E5EB48C713E4595B9ECEB07A0513AA74EDE7F3745D2
'use strict';
import template from './itemMasterQuery.html!text';
import controller from './itemMasterQuery.controller';

let itemMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterQueryComponent;
