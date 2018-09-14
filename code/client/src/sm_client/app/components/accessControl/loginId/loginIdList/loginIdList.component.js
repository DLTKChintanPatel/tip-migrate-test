// LINT_TAG CA03D64E2E16B739909123C0975A6BD430BD467824E8D00725368515A37AF9DD
'use strict';
import template from './loginIdList.html!text';
import controller from './loginIdList.controller';

let loginIdListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdListComponent;
