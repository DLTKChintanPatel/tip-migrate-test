// LINT_TAG 7C55D997060E4DEE99B11D95E48502F76D4B0AE370E0AE20E7C0D988E1B9F5E8
'use strict';
import template from './partGroupQuery.html!text';
import controller from './partGroupQuery.controller';

let partGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupQueryComponent;
