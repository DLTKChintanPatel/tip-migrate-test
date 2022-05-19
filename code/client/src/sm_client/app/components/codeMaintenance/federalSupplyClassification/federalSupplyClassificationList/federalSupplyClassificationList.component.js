// LINT_TAG D9CC25700AF64CC5C1DBA111962B32EF907752C92445923DC86FC2B728584D24
'use strict';
import template from './federalSupplyClassificationList.html-modified.js';
import controller from './federalSupplyClassificationList.controller';

let federalSupplyClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyClassificationListComponent;
