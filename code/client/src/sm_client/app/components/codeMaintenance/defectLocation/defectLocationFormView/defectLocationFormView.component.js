// LINT_TAG 51C0FD18DE11B9D5318F6234CC6A973D76A0CCBDB78DB240E58DC441EF94E791
'use strict';
import template from './defectLocationFormView.html!text';
import controller from './defectLocationFormView.controller';

let defectLocationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationFormViewComponent;
