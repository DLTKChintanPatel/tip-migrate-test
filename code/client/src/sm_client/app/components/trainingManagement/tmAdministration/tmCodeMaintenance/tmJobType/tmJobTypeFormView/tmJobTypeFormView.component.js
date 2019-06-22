'use strict';
import template from './tmJobTypeFormView.html!text';
import controller from './tmJobTypeFormView.controller';

let tmJobTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobTypeFormViewComponent;
