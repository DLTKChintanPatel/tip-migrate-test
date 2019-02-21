'use strict';
import template from './dmRelease.html!text';
import controller from './dmRelease.controller';

let dmReleaseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmReleaseComponent;