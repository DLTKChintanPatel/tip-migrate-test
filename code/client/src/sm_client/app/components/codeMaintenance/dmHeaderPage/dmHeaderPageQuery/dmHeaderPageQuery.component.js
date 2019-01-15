// LINT_TAG BB738AE39F252295EE3E479A7D247BC957C6E2CB5B0CB5F945210E8CCFB9D907
'use strict';
import template from './dmHeaderPageQuery.html!text';
import controller from './dmHeaderPageQuery.controller';

let dmHeaderPageQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageQueryComponent;
