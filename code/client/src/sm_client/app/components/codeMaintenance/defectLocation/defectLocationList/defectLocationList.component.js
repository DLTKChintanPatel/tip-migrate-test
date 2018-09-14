'use strict';
import template from './defectLocationList.html!text';
import controller from './defectLocationList.controller';

let defectLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationListComponent;
