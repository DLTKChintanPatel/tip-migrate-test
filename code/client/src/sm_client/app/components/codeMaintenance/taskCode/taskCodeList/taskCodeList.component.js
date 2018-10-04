// LINT_TAG 35617F5A5D4A09ECA16F78AA452027F1FE9EE4409828307CBE22A11B25AEF521
'use strict';
import template from './taskCodeList.html!text';
import controller from './taskCodeList.controller';

let taskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeListComponent;
