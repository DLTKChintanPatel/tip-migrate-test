// LINT_TAG DA1B64BCF7A514FFA81AB832F7CC850F54DC0684C31C6FA5CFDA5508963736BD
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
