// LINT_TAG 8C4EA82961B248A7DDF1464740B40D6573C425CF32E45D177F3FBABBE6315887
'use strict';
import template from './shopFloorExecutionModule.html-modified.js';
import controller from './shopFloorExecutionModule.controller';

let shopFloorExecutionModuleComponent = function(){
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

export default shopFloorExecutionModuleComponent;
