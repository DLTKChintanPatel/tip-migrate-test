'use strict';
import template from './ipTypeList.html!text';
import controller from './ipTypeList.controller';

let ipTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipTypeListComponent;
