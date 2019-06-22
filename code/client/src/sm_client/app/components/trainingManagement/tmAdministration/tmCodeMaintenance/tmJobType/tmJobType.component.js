'use strict';
import template from './tmJobType.html!text';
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