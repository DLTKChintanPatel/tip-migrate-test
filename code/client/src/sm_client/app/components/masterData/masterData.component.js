'use strict';
import template from './masterData.html!text';
import controller from './masterDataState.controller';

let masterDataComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default masterDataComponent;