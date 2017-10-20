'use strict';
import template from './caTypeList.html!text';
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
