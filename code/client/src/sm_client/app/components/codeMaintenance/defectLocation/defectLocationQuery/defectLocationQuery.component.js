'use strict';
import template from './defectLocationQuery.html!text';
import controller from './defectLocationQuery.controller';

let defectLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationQueryComponent;
