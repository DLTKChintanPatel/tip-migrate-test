// LINT_TAG 99B6743BA1160810DB2389B74E3F71A9093529CB8CD995855940D9420793F2D2
'use strict';
import template from './workShiftFindForm.html!text';
import controller from './workShiftFindForm.controller';

let workShiftFindFormComponent = function(){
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

export default workShiftFindFormComponent;