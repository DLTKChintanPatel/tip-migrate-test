// LINT_TAG 79FFFACF3B09497DC8CD8D9830F60D4CCDFB9D8BD48950B9800F07636ABD3D6B
'use strict';
import template from './accessControlModule.html!text';
import controller from './accessControlModule.controller';

let accessControlModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default accessControlModuleComponent;
