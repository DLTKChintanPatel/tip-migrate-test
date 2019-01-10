// LINT_TAG 58AE40022673B5CA365B6EC9F78B17EB53079D0F98D41251D7812B99340F07A4
'use strict';
import template from './inspectionLevelFormView.html!text';
import controller from './inspectionLevelFormView.controller';

let inspectionLevelFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelFormViewComponent;
