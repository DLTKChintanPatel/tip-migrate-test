'use strict';
import template from './defectCodeFormView.html!text';
import controller from './defectCodeFormView.controller';

let defectCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeFormViewComponent;
