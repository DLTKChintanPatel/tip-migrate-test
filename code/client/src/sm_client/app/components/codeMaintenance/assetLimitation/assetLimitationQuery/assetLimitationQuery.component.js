// LINT_TAG 5BAE8F57EFA1A15922A30DCC3DD3ADF326DE7011A1109240021B0B68AEC346B7
'use strict';
import template from './assetLimitationQuery.html!text';
import controller from './assetLimitationQuery.controller';

let assetLimitationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetLimitationQueryComponent;
