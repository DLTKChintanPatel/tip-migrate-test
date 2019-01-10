// LINT_TAG 885E6FFEC418997EAFB91C68BE2DEC3C58B174115B51B1F8EE92E554203F5D95
'use strict';
import template from './standardTextQuery.html!text';
import controller from './standardTextQuery.controller';

let standardTextQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextQueryComponent;
