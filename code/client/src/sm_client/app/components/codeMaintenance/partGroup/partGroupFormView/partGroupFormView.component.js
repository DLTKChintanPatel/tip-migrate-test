// LINT_TAG 60C24782A8EBC706047C19F5E6EA7A9AE78077419410329537DE56B67937F639
'use strict';
import template from './partGroupFormView.html!text';
import controller from './partGroupFormView.controller';

let partGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupFormViewComponent;
