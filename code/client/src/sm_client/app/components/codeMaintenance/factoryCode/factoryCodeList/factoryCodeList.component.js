// LINT_TAG 6E815FC3632E3BEE852E0CAA6445B1CC454ACC51F185E1B471B2C519B2D70BD
'use strict';
import template from './factoryCodeList.html!text';
import controller from './factoryCodeList.controller';

let factoryCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeListComponent;
