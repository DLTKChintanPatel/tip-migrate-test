'use strict';
import template from './tmJobType.html';
import controller from './tmJobType.controller';

let tmJobTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobTypeComponent;