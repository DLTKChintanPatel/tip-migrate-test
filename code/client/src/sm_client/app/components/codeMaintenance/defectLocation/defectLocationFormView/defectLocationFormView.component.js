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
