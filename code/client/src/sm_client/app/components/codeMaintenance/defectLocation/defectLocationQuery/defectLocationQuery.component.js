// LINT_TAG 7DA6A3CD6168654C93BAC610FC2D4453D4256B7CACA04AE849673D5124BE70F3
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
