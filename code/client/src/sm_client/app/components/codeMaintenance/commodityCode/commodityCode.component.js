// LINT_TAG 60ADF0BF00E2F54D4BDD8E984DC81576E70116B1FBA78941B68F76AA5E725363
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
