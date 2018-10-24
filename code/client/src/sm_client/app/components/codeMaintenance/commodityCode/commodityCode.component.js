// LINT_TAG 1BA7A38D149FEB807B58477DD14E19FFC062A5048FCC8EF63A7D4FE50092D84
'use strict';
import template from './commodityCode.html!text';
import controller from './commodityCode.controller';

let commodityCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeComponent;
