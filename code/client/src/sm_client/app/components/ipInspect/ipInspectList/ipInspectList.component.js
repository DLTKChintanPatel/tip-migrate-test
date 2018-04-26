'use strict';
import template from './ipInspectList.html!text';
import controller from './ipInspectList.controller';

let ipInspectListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipInspectListComponent;
