// LINT_TAG BC2F959908E76C03B7767F1E4D7D6B6E652AB493574E91F29103A239AA9E33AC
'use strict';
import template from './commodityCodeList.html!text';
import controller from './commodityCodeList.controller';

let commodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeListComponent;
