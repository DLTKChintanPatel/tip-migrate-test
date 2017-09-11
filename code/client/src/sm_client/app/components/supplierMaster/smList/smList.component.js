'use strict';
import template from './smList.html!text';
import controller from './smList.controller';

let smListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smListComponent;
