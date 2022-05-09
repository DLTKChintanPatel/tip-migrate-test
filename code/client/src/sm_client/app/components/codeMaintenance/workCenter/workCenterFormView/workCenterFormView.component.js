'use strict';
import template from './workCenterFormView.html';
import controller from './workCenterFormView.controller';

let workCenterFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workCenterFormViewComponent;
