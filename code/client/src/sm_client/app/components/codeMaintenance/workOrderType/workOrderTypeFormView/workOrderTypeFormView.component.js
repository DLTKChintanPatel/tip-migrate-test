// LINT_TAG 5F092FA9439C8343E8494B618793A89B07970C6197BC38F8AC1AF18130CE6D55
'use strict';
import template from './workOrderTypeFormView.html!text';
import controller from './workOrderTypeFormView.controller';

let workOrderTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeFormViewComponent;
