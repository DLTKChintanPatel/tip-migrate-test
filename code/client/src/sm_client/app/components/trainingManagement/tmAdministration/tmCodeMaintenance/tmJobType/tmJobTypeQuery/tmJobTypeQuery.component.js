'use strict';
import template from './tmJobTypeQuery.html-modified.js';
import controller from './tmJobTypeQuery.controller';

let tmJobTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobTypeQueryComponent;
