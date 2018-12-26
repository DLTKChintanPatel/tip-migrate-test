'use strict';
import template from './tmPersonnelClassFormView.html!text';
import controller from './tmPersonnelClassFormView.controller';

let tmPersonnelClassFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelClassFormViewComponent;
