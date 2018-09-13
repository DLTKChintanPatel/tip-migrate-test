'use strict';
import template from './defectCodeList.html!text';
import controller from './defectCodeList.controller';

let defectCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeListComponent;
