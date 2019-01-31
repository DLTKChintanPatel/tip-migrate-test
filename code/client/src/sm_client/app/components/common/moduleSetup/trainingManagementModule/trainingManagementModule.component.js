// LINT_TAG 114C6150E50CFE964D111488486E628AA8BC34F0D502945C991628E47B71C2F3
'use strict';
import template from './trainingManagementModule.html!text';
import controller from './trainingManagementModule.controller';

let trainingManagementModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default trainingManagementModuleComponent;
