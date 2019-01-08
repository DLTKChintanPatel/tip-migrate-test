// LINT_TAG 86299E3FC5B5EA40E99D996679FAD5F17EFBAB870496FCE7CFB7B14424DC4345
'use strict';
import template from './tmPersonnelTypeList.html!text';
import controller from './tmPersonnelTypeList.controller';

let tmPersonnelTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeListComponent;

