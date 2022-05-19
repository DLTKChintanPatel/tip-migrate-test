'use strict';
import template from './caTypeList.html-modified.js';
import controller from './caTypeList.controller';

let caTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeListComponent;
