'use strict';
import template from './tmJobTypeList.html-modified.js';
import controller from './tmJobTypeList.controller';

let tmJobTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobTypeListComponent;
