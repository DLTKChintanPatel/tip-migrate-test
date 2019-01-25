// LINT_TAG 114C6150E50CFE964D111488486E628AA8BC34F0D502945C991628E47B71C2F3
'use strict';
import template from './receivingInspectionModule.html!text';
import controller from './receivingInspectionModule.controller';

let receivingInspectionModuleComponent = function(){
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

export default receivingInspectionModuleComponent;
