// LINT_TAG 37C41252F0F1036C47D25A476A1D198CC1CBB58A4159A653C934C6B11B99529B
'use strict';
import template from './sampleMethodList.html!text';
import controller from './sampleMethodList.controller';

let sampleMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodListComponent;
