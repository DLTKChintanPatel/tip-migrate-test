'use strict';
import template from './tmJobTypeQuery.html';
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
