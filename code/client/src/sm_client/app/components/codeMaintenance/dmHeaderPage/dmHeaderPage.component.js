// LINT_TAG 2813C9C00A6F716C19E5F4BEAB7ACE6A484B4A1E3C3D423D9E44A4FC14585291
'use strict';
import template from './dmHeaderPage.html!text';
import controller from './dmHeaderPage.controller';

let dmHeaderPageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageComponent;